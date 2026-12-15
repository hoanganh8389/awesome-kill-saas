#!/usr/bin/env bash
# Timed run of an upstream app's OWN tests at a pinned commit, for one scoped domain proof.
# Usage: bash upstream-vitest-run.sh <empty-work-dir> <log-file> <repo> <commit> <pg-user|none> <pg-db> <host-port> <test-file>...
# Starts a throwaway postgres:16-alpine container named aks-proof-<port> (removed at the end) when pg-user is not "none".
# Nothing from the upstream repository is modified; nothing but the named test files is run.
set -u
WORK=$1; LOG=$2; REPO=$3; PIN=$4; PGU=$5; PGDB=$6; PORT=$7; shift 7
T0=$(date +%s.%N)
t() { awk -v a="$T0" -v b="$(date +%s.%N)" 'BEGIN{printf "%.1f", b-a}'; }
say() { echo "[$(t)s] $*" | tee -a "$LOG"; }
cd "$WORK" || exit 2
say "timer start; node $(node --version); pnpm $(pnpm --version)"
git clone -q "https://github.com/$REPO" app && git -C app checkout -q --detach "$PIN"
say "cloned $REPO at $(git -C app rev-parse HEAD)"
cd app || exit 3
pnpm install --frozen-lockfile >"$WORK/install.log" 2>&1; INST=$?
say "pnpm install exit $INST"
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
SETUP=$(t)
if [ -n "$URL" ]; then TEST_DATABASE_URL="$URL" pnpm exec vitest run --reporter=verbose "$@" >"$WORK/tests.log" 2>&1; else env -u TEST_DATABASE_URL pnpm exec vitest run --reporter=verbose "$@" >"$WORK/tests.log" 2>&1; fi
RC=$?
say "tests exit $RC: $(sed 's/\x1b\[[0-9;]*m//g' "$WORK/tests.log" | grep -E '^ *(Test Files|Tests) ' | tr -s ' ' | tr '\n' ' ')"
[ -n "$URL" ] && docker rm -f "aks-proof-$PORT" >/dev/null 2>&1 && say "postgres container removed"
TOTAL=$(t)
echo "{\"setup_seconds\": $SETUP, \"total_seconds\": $TOTAL, \"install_exit\": $INST, \"tests_exit\": $RC}" | tee -a "$LOG"
