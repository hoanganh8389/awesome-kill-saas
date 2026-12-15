#!/usr/bin/env bash
# Timed run for recipe quotation-from-screenshot. Usage: bash s2a-run.sh <empty-work-dir> <npm-cache-dir> <log-file>
# Starts and removes its own Postgres container. Runs only upstream code at the pinned commit plus
# evidence/harness/s2a-quotation-230.test.ts (acceptance declared before the run).
set -u
WORK=$1; export npm_config_cache=$2; LOG=$3
PIN=06cbf84f319662ca191357ea2a84a85791083e98
HERE=$(cd "$(dirname "$0")" && pwd)
PG=aks-s2a-pg-$$; PORT=55451
T0=$(date +%s.%N)
t() { awk -v a="$T0" -v b="$(date +%s.%N)" 'BEGIN{printf "%.1f", b-a}'; }
say() { echo "[$(t)s] $*" | tee -a "$LOG"; }
cd "$WORK" || exit 2
say "timer start; node $(node --version); docker $(docker version --format '{{.Server.Version}}')"
git clone -q https://github.com/hoanganh8389/screenshot-to-anything s2a && git -C s2a checkout -q --detach $PIN
say "cloned at $(git -C s2a rev-parse HEAD)"
cd s2a/examples/quotation/app || exit 3
npm install --no-audit --no-fund >"$WORK/npm-install.log" 2>&1; say "npm install exit $?"
docker run -d --name $PG -e POSTGRES_USER=s2a -e POSTGRES_PASSWORD=s2a -p 127.0.0.1:$PORT:5432 postgres:16-alpine >/dev/null
for i in $(seq 1 60); do docker exec $PG pg_isready -U s2a -q && break; sleep 1; done
say "postgres ready ($PG on $PORT)"
SETUP=$(t)
export TEST_DATABASE_URL=postgres://s2a:s2a@127.0.0.1:$PORT/postgres
npm run test:junit >"$WORK/upstream-tests.log" 2>&1; UP=$?
say "upstream app tests exit $UP: $(grep -E '^ℹ (tests|pass|fail|skipped)' "$WORK/upstream-tests.log" | tr '\n' ' ')"
cp "$HERE/s2a-quotation-230.test.ts" test/aks-quotation-230.test.ts
node --test --no-warnings --test-concurrency=1 test/aks-quotation-230.test.ts >"$WORK/aks-tests.log" 2>&1; AKS=$?
say "AKS acceptance tests exit $AKS: $(grep -E '^ℹ (tests|pass|fail|skipped)' "$WORK/aks-tests.log" | tr '\n' ' ')"
TOTAL=$(t)
docker rm -f $PG >/dev/null; say "removed $PG"
echo "{\"setup_seconds\": $SETUP, \"total_seconds\": $TOTAL, \"upstream_exit\": $UP, \"aks_exit\": $AKS}" | tee -a "$LOG"
