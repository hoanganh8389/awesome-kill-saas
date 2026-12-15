// Acceptance harness for recipe task-tracker-html. It does not reimplement HTML to Anything:
// it runs the published package on the upstream example page and drives a real browser.
// Usage (from an empty working folder, with playwright-core resolvable through NODE_PATH):
//   node h2a-persistence.mjs <path-to-notes.html> <out.json>
// Records timings and results; redacts the app key from everything it writes.
import { spawn, execSync } from 'node:child_process';
import { writeFileSync, existsSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(join(process.cwd(), 'noop.js'));
const { chromium } = require('playwright-core');
const [page0, outFile] = process.argv.slice(2);
const PKG = '@bizcity/html-to-anything@0.3.0';
const NAME = 'tracker';
const nonce = `AKS synthetic task ${Date.now().toString(36)}`;
const t0 = performance.now();
const at = () => +((performance.now() - t0) / 1000).toFixed(2);
const log = [];
const step = (s, extra = {}) => { log.push({ t: at(), step: s, ...extra }); console.log(`[${at()}s] ${s}`); };
const redact = (s) => s.replace(/k=[A-Za-z0-9_-]+/g, 'k=<redacted>');

function start(arg) {
  return new Promise((ok, fail) => {
    const p = spawn(`npx --yes ${PKG} ${arg} --no-open --name ${NAME} --lang en`, { shell: true, env: process.env });
    let out = '';
    const timer = setTimeout(() => fail(new Error('no link within 300 s')), 300000);
    const on = (d) => {
      out += d;
      const m = out.match(/http:\/\/127\.0\.0\.1:(\d+)\/\?k=([A-Za-z0-9_-]+)/);
      if (m) { clearTimeout(timer); ok({ p, url: m[0], port: m[1], out: () => redact(out) }); }
    };
    p.stdout.on('data', on); p.stderr.on('data', on);
    p.on('exit', (c) => fail(new Error(`exited ${c}: ${redact(out)}`)));
  });
}
function stop(p) {
  try { execSync(`taskkill /pid ${p.pid} /T /F`, { stdio: 'ignore' }); } catch { p.kill('SIGKILL'); }
}
async function frameWith(page, sel) {
  for (let i = 0; i < 100; i++) {
    for (const f of page.frames()) if (await f.$(sel).catch(() => null)) return f;
    await page.waitForTimeout(100);
  }
  throw new Error(`no frame with ${sel}`);
}

const results = {};
let browser;
try {
  step('timer start: run published package on the upstream example (cold npm cache)');
  const a = await start(`"${resolve(page0)}"`);
  results.setup_seconds = at();
  step('server ready', { output: a.out() });
  browser = await chromium.launch({ channel: 'msedge', headless: true });

  const c1 = await browser.newContext();
  const p1 = await c1.newPage();
  await p1.goto(a.url);
  const f1 = await frameWith(p1, '#noteForm');
  results['AT-1'] = 'pass'; step('AT-1 page opened with key');
  await f1.fill('#note', nonce);
  await f1.click('#noteForm button');
  await f1.waitForFunction((n) => [...document.querySelectorAll('#notes li')].some((li) => li.textContent === n), nonce);
  await p1.waitForTimeout(1500); // let the shim flush to the server
  const db = join(process.cwd(), NAME, 'data.db');
  results['AT-2'] = existsSync(db) && statSync(db).size > 0 ? 'pass' : 'fail';
  step(`AT-2 item added; data.db ${existsSync(db) ? statSync(db).size + ' bytes' : 'missing'}`);
  await c1.close();

  stop(a.p);
  step('server killed (taskkill /T /F)');
  const b = await start(`"${join(process.cwd(), NAME)}"`);
  step('server restarted from the app folder', { output: b.out() });
  const c2 = await browser.newContext(); // fresh browser profile: nothing in local browser storage
  const p2 = await c2.newPage();
  await p2.goto(b.url);
  const f2 = await frameWith(p2, '#notes');
  const seen = await f2.waitForFunction((n) => [...document.querySelectorAll('#notes li')].some((li) => li.textContent === n), nonce, { timeout: 10000 }).then(() => true, () => false);
  results['AT-3'] = seen ? 'pass' : 'fail';
  step(`AT-3 item visible after restart in a fresh browser profile: ${seen}`);
  await c2.close();

  const c3 = await browser.newContext();
  const p3 = await c3.newPage();
  await p3.goto(`http://127.0.0.1:${b.port}/`);
  const body = await p3.textContent('body');
  results['AT-4'] = /Ask for the link/.test(body) ? 'pass' : 'fail';
  step(`AT-4 without key: ${results['AT-4']}`);
  await c3.close();
  results.total_seconds = at();
  results.check_seconds = +(results.total_seconds - results.setup_seconds).toFixed(2);
  stop(b.p);
} catch (e) {
  results.error = redact(String(e && e.stack || e));
  step('error', { error: results.error });
} finally {
  if (browser) await browser.close();
}
const passed = ['AT-1', 'AT-2', 'AT-3', 'AT-4'].filter((k) => results[k] === 'pass').length;
writeFileSync(outFile, JSON.stringify({ package: PKG, browser: 'msedge headless (playwright-core 1.57.0)', node: process.version, platform: `${process.platform} ${process.arch}`, results, passed, total: 4, log }, null, 2) + '\n');
console.log(JSON.stringify(results));
process.exit(passed === 4 ? 0 : 1);
