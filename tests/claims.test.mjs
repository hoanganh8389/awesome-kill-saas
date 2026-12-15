// Claim guards for spec v0.3: token scoreboard, campaign figures, app profiles, README wording.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, mutate, edit } from './helpers.mjs';

const has = (errors, code, re) => errors.some((e) => e.code === code && (!re || re.test(`${e.where} ${e.message}`)));
const SB = 'catalog/scoreboard.json';
const CP = 'catalog/campaign.json';
const run = (n, p) => Array.from({ length: n }, (_, i) => `${p}-${i + 1}`);
const measured = (b, r, extra = {}) => (s) => {
  Object.assign(s.rows[0], { state: 'measured', model: 'claude-sonnet-5-5', same_scope: true, baseline: { passing_runs: b.n, run_ids: run(b.n, 'baseline'), tokens: b.tokens }, reuse: { passing_runs: r.n, run_ids: run(r.n, 'opensilk'), tokens: r.tokens }, reduction_pct: Math.round(1000 * (1 - r.tokens / b.tokens)) / 10 }, extra);
};

// ---- token scoreboard
test('scoreboard: a well-formed measured row passes', () => {
  assert.deepEqual(mutate((d) => edit(d, SB, measured({ n: 5, tokens: 1000000 }, { n: 5, tokens: 300000 }))), []);
});
test('scoreboard: measured needs >= 5 passing runs per arm', () => {
  assert.ok(has(mutate((d) => edit(d, SB, measured({ n: 5, tokens: 1000000 }, { n: 4, tokens: 300000 }))), 'scoreboard', />= 5 passing runs/));
});
test('scoreboard: measured needs the same scope and a model', () => {
  const e = mutate((d) => edit(d, SB, measured({ n: 5, tokens: 1000000 }, { n: 5, tokens: 300000 }, { same_scope: null, model: null })));
  assert.ok(has(e, 'scoreboard', /same_scope/));
  assert.ok(has(e, 'scoreboard', /model/));
});
test('scoreboard: reduction must follow the formula', () => {
  assert.ok(has(mutate((d) => edit(d, SB, measured({ n: 5, tokens: 1000000 }, { n: 5, tokens: 300000 }, { reduction_pct: 90 }))), 'scoreboard', /by the formula/));
});
test('scoreboard: unknown tokens are not zero, and measured needs totals', () => {
  assert.ok(has(mutate((d) => edit(d, SB, (s) => { s.rows[0].reuse.tokens = 0; })), 'scoreboard', /null, not zero/));
  assert.ok(has(mutate((d) => edit(d, SB, measured({ n: 5, tokens: 1000000 }, { n: 5, tokens: null }))), 'scoreboard', /token totals/));
});
test('scoreboard: a not-run row may not state a reduction', () => {
  assert.ok(has(mutate((d) => edit(d, SB, (s) => { s.rows[0].reduction_pct = 90; })), 'scoreboard', /only a measured row/));
});
test('scoreboard: counting more passing runs than run ids is refused', () => {
  assert.ok(has(mutate((d) => edit(d, SB, (s) => { s.rows[0].baseline.passing_runs = 5; })), 'scoreboard', /more passing runs/));
});
test('scoreboard: the 90% target stays a target', () => {
  assert.ok(has(mutate((d) => edit(d, SB, (s) => { s.target.state = 'measured'; })), 'schema', /target/));
});

// ---- campaign figures
test('campaign: a measured figure needs evidence', () => {
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.figures[2].state = 'measured'; })), 'claim', /tokens-90: measured needs evidence/));
});
test('campaign: a qualifier, when present, must say target while any figure is a target', () => {
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.hero.en.qualifier = 'Proven savings.'; })), 'claim', /hero\.en\.qualifier/));
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.hero.vi.qualifier = 'Đã chứng minh.'; })), 'claim', /hero\.vi\.qualifier/));
});
test('campaign: Three Less is exactly three, in order', () => {
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.three_less.reverse(); })), 'claim', /three_less/));
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.three_less.push({ ...k.three_less[0], id: 'retesting' }); })), 'claim', /three_less/));
});
test('campaign: ownership promises link only to profiled apps', () => {
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.ownership.items[0].apps = ['open-nothing']; })), 'ref', /unknown app open-nothing/));
});
test('campaign: forbidden claims are refused in campaign copy', () => {
  assert.ok(has(mutate((d) => edit(d, CP, (k) => { k.hero.en.economic = 'Saves 90% of tokens.'; })), 'claim', /forbidden/i));
});

// ---- app profiles
test('apps: a capability verified by a failing case is refused', () => {
  assert.ok(has(mutate((d) => edit(d, 'catalog/apps/open-ketoan.json', (a) => { a.capabilities[0].verified_by = 'case-20261215-ledger-vouchers-open-ketoan-run1'; })), 'claim', /passing case/));
});
test('apps: a planned capability cannot be verified', () => {
  assert.ok(has(mutate((d) => edit(d, 'catalog/apps/open-kiot.json', (a) => { a.capabilities[6].verified_by = 'case-20261215-retail-checkout-open-kiot-cold'; })), 'claim', /planned capability/));
});
test('apps: an app without a license cannot be marked passed', () => {
  assert.ok(has(mutate((d) => edit(d, 'catalog/apps/open-pos.json', (a) => { a.verification = { status: 'passed', cases: ['case-20261215-retail-checkout-open-kiot-cold'] }; })), 'license'));
});

// ---- README wording
test('every README line with 90% says target, aim or goal', () => {
  for (const f of ['README.md', 'README.vi.md']) {
    // Blocks between opensilk:* markers are generated by opensilk-growth and checked by its own audit; the
    // scoreboard block there is a table of D90 / D365 targets under a "target" header.
    const lines = readFileSync(join(ROOT, f), 'utf8').split('\n');
    let growth = false;
    lines.forEach((line, i) => {
      if (/<!-- opensilk:[a-z-]+:start -->/.test(line)) growth = true;
      if (/<!-- opensilk:[a-z-]+:end -->/.test(line)) growth = false;
      if (growth || !/90\s?%/.test(line)) return;
      const ctx = lines.slice(Math.max(0, i - 3), i + 4).join(' ');
      assert.match(ctx, /target|aim|goal|mục tiêu|hướng tới/i, `${f}:${i + 1} states 90% without a target qualifier nearby`);
    });
  }
});
test('README never infers token savings from foundation readiness and never calls a demo a cancellation', () => {
  for (const f of ['README.md', 'README.vi.md']) {
    const t = readFileSync(join(ROOT, f), 'utf8').toLowerCase();
    assert.doesNotMatch(t, /90% done[^.\n]*(so|therefore|means)[^.\n]*tokens/);
    assert.doesNotMatch(t, /(cancel|huỷ|hủy)[^.\n]*(demo|chạy thử)[^.\n]*(subscription|thuê bao)/);
    assert.doesNotMatch(t, /majority of (all )?saas/);
  }
});
test('every domain has >= 5 entries and >= 2 recipes', () => {
  const entries = readdirSync(join(ROOT, 'catalog/entries')).map((f) => JSON.parse(readFileSync(join(ROOT, 'catalog/entries', f), 'utf8')));
  const recipes = readdirSync(join(ROOT, 'recipes')).filter((d) => existsSync(join(ROOT, 'recipes', d, 'recipe.json'))).map((d) => JSON.parse(readFileSync(join(ROOT, 'recipes', d, 'recipe.json'), 'utf8')));
  for (const dom of ['crm', 'pos-sales', 'accounting']) {
    const ids = new Set(entries.filter((e) => e.category === dom).map((e) => e.id));
    assert.ok(ids.size >= 5, `${dom}: ${ids.size} entries`);
    assert.ok(recipes.filter((r) => ids.has(r.entry_id)).length >= 2, `${dom}: fewer than 2 recipes`);
  }
  assert.ok(entries.length >= 20 && entries.length <= 30, `${entries.length} entries`);
});
