#!/usr/bin/env node
// Schema, reference, claim, security and evidence checks for the catalog.
// Usage: node scripts/validate.mjs [--root <dir>] [--json]
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, loadSchemas } from './lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const root = resolve(args.includes('--root') ? args[args.indexOf('--root') + 1] : join(here, '..'));
// Schemas always come from this repository, never from the tree being checked.
const { repo, errors } = check(root, loadSchemas(join(here, '..')));
if (args.includes('--json')) console.log(JSON.stringify({ ok: !errors.length, errors }, null, 2));
else if (errors.length) {
  for (const e of errors) console.error(`✖ [${e.code}] ${e.where}: ${e.message}`);
  console.error(`\n${errors.length} error(s)`);
} else {
  console.log(`✔ ${repo.entries.length} entries, ${repo.recipes.length} recipes, ${repo.cases.length} cases: valid`);
}
process.exit(errors.length ? 1 : 0);
