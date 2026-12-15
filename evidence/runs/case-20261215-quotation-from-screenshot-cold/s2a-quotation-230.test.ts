// Awesome Kill SaaS acceptance for recipe quotation-from-screenshot, declared before the run:
//   AKS-AT-1  2 × 100 at 10 % → 180, 1 × 50 → 50, total 230 (synthetic, no tax, no ledger)
//   AKS-AT-2  a discount above 30 % is refused
//   AKS-AT-4  after the app instance is closed, the quotation is read back unchanged by a new app
//             instance and by a new database connection (restart persistence)
// Copied into the upstream example's test/ folder at run time. Uses the example's own helpers and HTTP
// routes (Fastify inject): no business rule is reimplemented here.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import pg from 'pg';
import { freshDatabase, caller } from './helpers.ts';

const dbh = await freshDatabase('aks_t');
process.env.DATABASE_URL = dbh.url;
const { buildApp } = await import('../src/app.ts');
const { closeDb } = await import('@bizcity/platform/db/client') as any;
after(async () => { await closeDb?.(); await dbh.drop(); });

let quotationId = '';

test('AKS-AT-1: two lines give 180 and 50, total 230', async () => {
  const { app, tenant } = await buildApp({ tenantCode: 'aks' });
  const call = caller(app); const S = tenant.sales.key; const M = tenant.manager.key;
  for (const [code, name, unit_price] of [['10001', 'Synthetic item A', 100], ['10002', 'Synthetic item B', 50]] as const) {
    const r = await call(M, 'POST', '/api/v1/quote/price-items', { code, name, unit_price });
    assert.equal(r.status, 200, JSON.stringify(r.error));
  }
  const q = await call(S, 'POST', '/api/v1/quote/quotations', { code: 'BG-2301', customer: 'Synthetic customer', quote_date: '2026-12-15' });
  assert.equal(q.status, 200, JSON.stringify(q.error));
  quotationId = q.data.id;
  const l1 = await call(S, 'POST', `/api/v1/quote/quotations/${quotationId}/lines`, { itemCode: '10001', qty: 2, discount: 10 });
  assert.equal(l1.data.lines.at(-1).amount, '180.00');
  const l2 = await call(S, 'POST', `/api/v1/quote/quotations/${quotationId}/lines`, { itemCode: '10002', qty: 1, discount: 0 });
  assert.equal(l2.data.lines.at(-1).amount, '50.00');
  assert.equal(l2.data.total, '230.00');
  await app.close();
});

test('AKS-AT-2: discount 31 is refused', async () => {
  const { app, tenant } = await buildApp({ tenantCode: 'aks' });
  const call = caller(app);
  const r = await call(tenant.sales.key, 'POST', `/api/v1/quote/quotations/${quotationId}/lines`, { itemCode: '10002', qty: 1, discount: 31 });
  assert.equal(r.status, 400);
  assert.equal((await call(tenant.sales.key, 'GET', `/api/v1/quote/quotations/${quotationId}/lines`)).data.lines.length, 2);
  await app.close();
});

test('AKS-AT-4: a new app instance and a new connection read the same quotation (restart persistence)', async () => {
  const { app, tenant } = await buildApp({ tenantCode: 'aks' });
  const call = caller(app);
  const got = await call(tenant.sales.key, 'GET', `/api/v1/quote/quotations/${quotationId}`);
  assert.equal(got.status, 200);
  assert.equal(Number(got.data.total), 230);
  await app.close();
  const c = new pg.Client({ connectionString: dbh.url }); await c.connect();
  const row = await c.query('SELECT q.total::text AS total, count(l.id)::int AS lines FROM quotations q JOIN quote_lines l ON l.quotation_id = q.id WHERE q.id = $1 GROUP BY q.total', [quotationId]);
  await c.end();
  assert.deepEqual(row.rows[0], { total: '230.00', lines: 2 });
});
