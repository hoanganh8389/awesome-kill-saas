#!/usr/bin/env bash
# Timed run for recipe bank-reconciliation-skill. Usage: bash ake-bankrec-run.sh <empty-work-dir> <log-file>
# Clones awesome-ke-toan at the pinned commit, runs its own test suite, then the pre-declared checks
# through the skill's own reconcile() on its own synthetic fixtures. No business rule is reimplemented.
set -u
WORK=$1; LOG=$2
PIN=f34e53b88b66522ed9227b6130089cdc82177bfd
T0=$(date +%s.%N)
t() { awk -v a="$T0" -v b="$(date +%s.%N)" 'BEGIN{printf "%.1f", b-a}'; }
say() { echo "[$(t)s] $*" | tee -a "$LOG"; }
cd "$WORK" || exit 2
say "timer start; node $(node --version)"
git clone -q https://github.com/hoanganh8389/awesome-ke-toan ake && git -C ake checkout -q --detach $PIN
say "cloned at $(git -C ake rev-parse HEAD)"
cd ake || exit 3
IN=skills/bank-reconciliation/examples/input
sha256sum $IN/* > "$WORK/inputs-before.sha256"
SETUP=$(t)
node --test --no-warnings tests/*.test.mjs >"$WORK/upstream-tests.log" 2>&1; UP=$?
say "upstream tests exit $UP: $(grep -E '^ℹ (tests|pass|fail|skipped)' "$WORK/upstream-tests.log" | tr '\n' ' ')"
cat > "$WORK/aks-check.mjs" <<'EOF'
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = process.argv[2];
const { reconcile } = await import('file://' + join(root, 'skills/bank-reconciliation/scripts/reconcile.mjs').replace(/\\/g, '/'));
const { cases } = await import('file://' + join(root, 'skills/bank-reconciliation/tests/golden.mjs').replace(/\\/g, '/'));
const dir = join(root, 'skills/bank-reconciliation/examples/input');
const r = reconcile(readFileSync(join(dir, 'sao-ke-mau.csv'), 'utf8'), readFileSync(join(dir, 'so-tien-gui-mau.csv'), 'utf8'), { windowDays: 3, bankOpening: '50000000', bookOpening: '50000000' });
const out = {};
const crit = cases.filter((c) => c.critical);
const failed = [];
for (const c of crit) { const res = c.run(); for (const [name, get, want] of c.checks) if (String(get(res)) !== String(want)) failed.push(`${c.id} ${name}`); }
out['AT-1'] = failed.length ? `fail: ${failed.join(', ')}` : `pass (${crit.length} critical golden cases)`;
out['AT-2'] = r.reconciliation_statement.difference === '6992250' && r.reconciliation_statement.unexplained === '0' ? 'pass' : 'fail';
const amb = r.ambiguous.map((a) => `${a.bank_ids}|${a.book_ids}`).join(';');
const autoMatched = r.matches.some((m) => m.bank_ids.includes('bank-L5') || m.bank_ids.includes('bank-L6'));
out['AT-3'] = amb === 'bank-L5,bank-L6|book-L6,book-L7' && !autoMatched ? 'pass' : 'fail';
console.log(JSON.stringify(out));
process.exit(Object.values(out).every((v) => v.startsWith('pass')) ? 0 : 1);
EOF
node "$WORK/aks-check.mjs" "$(pwd)" >"$WORK/aks-check.log" 2>&1; AKS=$?
sha256sum $IN/* > "$WORK/inputs-after.sha256"
cmp -s "$WORK/inputs-before.sha256" "$WORK/inputs-after.sha256"; RO=$?
say "AKS checks exit $AKS: $(cat "$WORK/aks-check.log") ; AT-4 inputs unchanged: $([ $RO = 0 ] && echo pass || echo fail)"
TOTAL=$(t)
echo "{\"setup_seconds\": $SETUP, \"total_seconds\": $TOTAL, \"upstream_exit\": $UP, \"aks_exit\": $AKS, \"inputs_unchanged\": $([ $RO = 0 ] && echo true || echo false)}" | tee -a "$LOG"
