import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, loadSchemas } from '../scripts/lib.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SCHEMAS = loadSchemas(ROOT);

/** A throwaway copy of the repository data, to mutate in a negative test. */
export function copyRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'aks-'));
  for (const p of ['catalog', 'recipes', 'cases', 'evidence', 'benchmarks', 'README.md', 'README.vi.md']) cpSync(join(ROOT, p), join(dir, p), { recursive: true });
  return { dir, done: () => rmSync(dir, { recursive: true, force: true }) };
}
export function edit(dir, file, fn) {
  const p = join(dir, file);
  const data = JSON.parse(readFileSync(p, 'utf8'));
  const out = fn(data) ?? data;
  writeFileSync(p, JSON.stringify(out, null, 2) + '\n');
}
export function codes(dir) {
  return check(dir, SCHEMAS).errors;
}
/** Run fn on a fresh copy and return the errors; the copy is removed afterwards. */
export function mutate(fn) {
  const r = copyRepo();
  try { fn(r.dir); return codes(r.dir); } finally { r.done(); }
}
