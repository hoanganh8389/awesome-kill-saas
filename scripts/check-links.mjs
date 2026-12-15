#!/usr/bin/env node
// Bounded network check, for the scheduled / manual workflow only (never a blocking PR check).
// Fetches only allowlisted hosts, only with HEAD/GET, never follows a link to another host,
// and checks that each pinned upstream path exists at its pinned commit.
// Usage: node scripts/check-links.mjs [--root <dir>] [--max 200]
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load, FETCH_ALLOWLIST } from './lib.mjs';

const args = process.argv.slice(2);
const root = resolve(args.includes('--root') ? args[args.indexOf('--root') + 1] : join(dirname(fileURLToPath(import.meta.url)), '..'));
const max = Number(args.includes('--max') ? args[args.indexOf('--max') + 1] : 200);
const { repo } = load(root);

const targets = new Set();
for (const { data: e } of repo.entries) for (const a of e?.alternatives ?? []) targets.add(a.url);
for (const { data: r } of repo.recipes) for (const u of r?.upstreams ?? []) {
  if (u.commit) targets.add(`https://raw.githubusercontent.com/${u.repo}/${u.commit}/${u.path.replace(/\/$/, '')}${u.path.endsWith('/') ? '/README.md' : ''}`);
}
const list = [...targets].filter((u) => FETCH_ALLOWLIST.has(new URL(u).hostname)).sort().slice(0, max);

async function probe(url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 15000);
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'manual', signal: ctl.signal, headers: { 'user-agent': 'awesome-kill-saas-link-check' } });
    if (res.status === 405) res = await fetch(url, { method: 'GET', redirect: 'manual', signal: ctl.signal });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      const host = loc ? new URL(loc, url).hostname : null;
      return { url, status: res.status, note: host && FETCH_ALLOWLIST.has(host) ? `redirects to ${loc}` : `redirects off allowlist (${host})` };
    }
    return { url, status: res.status };
  } catch (e) {
    return { url, status: 0, note: e.name };
  } finally { clearTimeout(t); }
}

const results = [];
for (let i = 0; i < list.length; i += 4) results.push(...await Promise.all(list.slice(i, i + 4).map(probe)));
let bad = 0;
for (const r of results) {
  const ok = r.status >= 200 && r.status < 400;
  if (!ok) bad++;
  console.log(`${ok ? '✔' : '✖'} ${r.status} ${r.url}${r.note ? ` — ${r.note}` : ''}`);
}
console.log(`\n${results.length} checked, ${bad} failing (redirects are reported, not followed)`);
process.exit(bad ? 1 : 0);
