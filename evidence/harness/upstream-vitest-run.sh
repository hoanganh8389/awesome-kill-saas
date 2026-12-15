#!/usr/bin/env bash
# Timed run of an upstream app's OWN tests at a pinned commit, for one scoped domain proof.
# Usage: bash upstream-vitest-run.sh <empty-work-dir> <log-file> <repo> <commit> <pg-user|none> <pg-db> <host-port> <test-file>...
# Starts a throwaway postgres:16-alpine container named aks-proof-<port> (removed at the end) when pg-user is not "none".
# Nothing from the upstream repository is modified; nothing but the named test files is run.
# Optional env: PM=npm (npm ci instead of pnpm install), SUBDIR=<dir> (run vitest there), DBVAR=<name> (variable the tests read, default TEST_DATABASE_URL).
set -u
WORK=$1; LOG=$2; REPO=$3; PIN=$4; PGU=$5; PGDB=$6; PORT=$7; shift 7
PM=${PM:-pnpm}; SUBDIR=${SUBDIR:-.}; DBVAR=${DBVAR:-TEST_DATABASE_URL}
VT="pnpm exec vitest"; [ "$PM" = npm ] && VT="npx --no-install vitest"
T0=$(date +%s.%N)
t() { awk -v a="$T0" -v b="$(date +%s.%N)" 'BEGIN{printf "%.1f", b-a}'; }
say() { echo "[$(t)s] $*" | tee -a "$LOG"; }
cd "$WORK" || exit 2
say "timer start; node $(node --version); $PM $($PM --version)"
git clone -q "https://github.com/$REPO" app && git -C app checkout -q --detach "$PIN"
say "cloned $REPO at $(git -C app rev-parse HEAD)"
cd app || exit 3
if [ "$PM" = npm ]; then npm ci --no-audit --no-fund >"$WORK/install.log" 2>&1; else pnpm install --frozen-lockfile >"$WORK/install.log" 2>&1; fi; INST=$?
say "$PM install exit $INST"
URL=
if [ "$PGU" != none ]; then
  NAME=aks-proof-$PORT
  docker rm -f "$NAME" >/dev/null 2>&1
  docker run -d --name "$NAME" -e POSTGRES_USER="$PGU" -e POSTGRES_PASSWORD=aks-proof -e POSTGRES_DB="$PGDB" -p 127.0.0.1:$PORT:5432 postgres:16-alpine >/dev/null
  for i in $(seq 1 60); do docker exec "$NAME" pg_isready -U "$PGU" -d "$PGDB" >/dev/null 2>&1 && break; sleep 1; done
  sleep 2
  URL="postgres://$PGU:aks-proof@127.0.0.1:$PORT/$PGDB"
  say "postgres ready on 127.0.0.1:$PORT db $PGDB"
fi
# PREP: '|'-separated npm script invocations the upstream CI runs before its tests (e.g. "build -w @x/y|db:seed"), run with the DB variable set.
PREP_RC=0
if [ -n "${PREP:-}" ]; then
  IFS='|' read -ra STEPS <<< "$PREP"
  for s in "${STEPS[@]}"; do
    env ${URL:+"$DBVAR=$URL"} npm run $s >>"$WORK/prep.log" 2>&1; rc=$?; say "prep 'npm run $s' exit $rc"; [ $rc != 0 ] && PREP_RC=$rc
  done
fi
SETUP=$(t)
# TEST_ENV: space-separated NAME=value pairs the upstream CI sets for its test step only.
if [ -n "$URL" ]; then (cd "$SUBDIR" && env "$DBVAR=$URL" ${TEST_ENV:-} $VT run --reporter=verbose "$@") >"$WORK/tests.log" 2>&1
else (cd "$SUBDIR" && env -u "$DBVAR" ${TEST_ENV:-} $VT run --reporter=verbose "$@") >"$WORK/tests.log" 2>&1; fi
RC=$?
say "tests exit $RC: $(sed 's/\x1b\[[0-9;]*m//g' "$WORK/tests.log" | grep -E '^ *(Test Files|Tests) ' | tr -s ' ' | tr '\n' ' ')"
[ -n "$URL" ] && docker rm -f "aks-proof-$PORT" >/dev/null 2>&1 && say "postgres container removed"
TOTAL=$(t)
echo "{\"setup_seconds\": $SETUP, \"total_seconds\": $TOTAL, \"install_exit\": $INST, \"prep_exit\": $PREP_RC, \"tests_exit\": $RC}" | tee -a "$LOG"
