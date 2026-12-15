import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { build, apply, LABEL } from '../scripts/generate.mjs';
import { ROOT, copyRepo, edit } from './helpers.mjs';

test('committed generated files are up to date (no drift)', () => {
  const files = apply(ROOT, build(ROOT));
  for (const [f, content] of Object.entries(files)) {
    assert.equal(readFileSync(join(ROOT, f), 'utf8').replace(/\r\n/g, '\n'), content, `${f} is stale: run npm run generate`);
  }
});

test('generation is deterministic and byte-stable', () => {
  const a = apply(ROOT, build(ROOT));
  const b = apply(ROOT, build(ROOT));
  assert.deepEqual(a, b);
  for (const content of Object.values(a)) assert.ok(!content.includes('\r'), 'no CR in output');
});

test('candidate entries never render with a verified label', () => {
  const entries = readdirSync(join(ROOT, 'catalog/entries')).map((f) => JSON.parse(readFileSync(join(ROOT, 'catalog/entries', f), 'utf8')));
  for (const lang of ['en', 'vi']) {
    const readme = readFileSync(join(ROOT, lang === 'en' ? 'README.md' : 'README.vi.md'), 'utf8');
    for (const e of entries) {
      const row = readme.split('\n').find((l) => l.startsWith(`| **${e.workflow[lang].replace(/\|/g, '\\|')}**`));
      assert.ok(row, `${e.id} missing from ${lang} README`);
      assert.ok(row.endsWith(`${LABEL[lang][e.status]} |`), `${e.id} has the wrong label`);
      if (e.status === 'candidate') assert.ok(!row.includes('✅') && !/verified|đã chạy thử/.test(row.split('|').at(-2)), `${e.id} looks verified`);
    }
  }
});

test('both READMEs list the same entries in the same order', () => {
  const ids = (lang) => JSON.parse(apply(ROOT, build(ROOT))['catalog/index.json']).entries.map((e) => e.id);
  assert.deepEqual(ids('en'), ids('vi'));
  const en = readFileSync(join(ROOT, 'README.md'), 'utf8').match(/\]\(recipes\/[^)]+\)/g);
  const vi = readFileSync(join(ROOT, 'README.vi.md'), 'utf8').match(/\]\(recipes\/[^)]+\)/g);
  assert.deepEqual(en, vi);
});

test('generation refuses an invalid tree', () => {
  const r = copyRepo();
  try {
    edit(r.dir, 'recipes/forms-formbricks/recipe.json', (x) => { x.status = 'demo-verified'; });
    assert.throws(() => build(r.dir), /validation error/);
  } finally { r.done(); }
});

test('ledger never sums savings across currencies and shows none without measured data', () => {
  const r = copyRepo();
  try {
    const out = build(r.dir);
    assert.match(out['section:en:ledger'], /none recorded/);
    edit(r.dir, 'cases/case-20261215-task-tracker-html-cold/case.json', (c) => { c.cost = { currency: 'USD', period: 'year', provenance: 'measured', previous_recurring: 120, new_recurring: 20, one_time: 0 }; });
    edit(r.dir, 'cases/case-20261215-quotation-from-screenshot-cold/case.json', (c) => { c.cost = { currency: 'VND', period: 'year', provenance: 'measured', previous_recurring: 3000000, new_recurring: 0, one_time: 0 }; });
    const line = build(r.dir)['section:en:ledger'].split('\n').find((l) => l.startsWith('| Measured savings'));
    assert.match(line, /100 USD\/year · 3000000 VND\/year/);
  } finally { r.done(); }
});

test('timings are grouped per recipe and start mode, never pooled', () => {
  const ledger = build(ROOT)['section:en:ledger'];
  assert.match(ledger, /task-tracker-html \(cold start\)/);
  assert.match(ledger, /quotation-from-screenshot \(cold start\)/);
  assert.doesNotMatch(ledger, /Time to first value, cold start/);
});

test('skill follows the opensilk-skills format and the root SKILL.md mirrors it', () => {
  const skill = readFileSync(join(ROOT, 'skills/kill-one-saas/SKILL.md'), 'utf8');
  assert.equal(readFileSync(join(ROOT, 'SKILL.md'), 'utf8'), skill, 'root SKILL.md must be an exact mirror');
  const fm = skill.match(/^---\n([\s\S]*?)\n---\n/)[1];
  assert.equal(fm.match(/^name: (.+)$/m)[1], 'kill-one-saas');
  const desc = fm.match(/^description: (.+)$/m)[1];
  assert.ok(desc.length >= 40 && desc.length <= 1024, `description length ${desc.length}`);
  assert.match(desc, /Use when/);
  assert.match(skill, /agentless-skill\/[0-9a-f]{40}\/skills\/agentless\/SKILL\.md/, 'AgentLess pinned to a full commit');
});
