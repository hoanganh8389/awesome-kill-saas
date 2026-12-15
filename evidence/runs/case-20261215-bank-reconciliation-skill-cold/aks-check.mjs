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
