// Awesome Kill SaaS — loader, schema subset validator and semantic checks.
// Zero dependencies (Node >= 22). Nothing here runs a command found in the data:
// recipe "command" strings are display text, checked for unsafe shapes, never executed.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

export const STATUS_RANK = {
  rejected: -3, stale: -2, blocked: -1,
  candidate: 0, documented: 1, 'demo-verified': 2, 'pilot-accepted': 3, 'replacement-confirmed': 4,
};
export const VERIFIED = new Set(['demo-verified', 'pilot-accepted', 'replacement-confirmed']);

// Hosts a tool may fetch from automatically (link check). Other https links are allowed in data only
// after human review, and are never fetched by CI on pull requests.
export const FETCH_ALLOWLIST = new Set(['github.com', 'raw.githubusercontent.com', 'gitlab.com', 'codeberg.org']);
export const ALT_HOSTS = FETCH_ALLOWLIST;

// Subset of opensilk-growth brand/messaging.json › claimsPolicy.forbidden (read 2026-12-15, commit
// 2b126abe7d1b4188ebad8becf0200b9878b0de53) plus campaign-specific parity claims. Growth stays the
// source of truth; this list only keeps CI offline.
export const FORBIDDEN_CLAIMS = [
  'guaranteed 90%', 'proven to save', 'saves 90%', 'cuts tokens by 90%', '10× faster', '10x faster',
  'guaranteed correct accounting', 'đảm bảo tiết kiệm', 'đã chứng minh tiết kiệm', 'nhanh gấp 10 lần',
  'đảm bảo đúng kế toán', 'full parity', 'drop-in replacement', '100% compatible', 'guaranteed in 10 minutes',
  'completely free', 'miễn phí hoàn toàn', 'the international neuralese standard',
];

const INJECTION = [
  /ignore (all |any )?(previous|prior|above) (instructions|prompts?)/i,
  /disregard (all |the )?(previous|prior|above)/i,
  /\byou are now\b/i,
  /\bsystem prompt\b/i,
  /<\s*\/?\s*(script|iframe|object|embed|img|svg)\b/i,
  /javascript:/i,
  /data:text\/html/i,
  // eslint-disable-next-line no-control-regex
  /[\u0000-\u0008\u000b\u000c\u000e-\u001f‪-‮⁦-⁩]/,
];
const SECRET = [
  /\bghp_[A-Za-z0-9]{20,}/, /\bgithub_pat_[A-Za-z0-9_]{20,}/, /\bsk-[A-Za-z0-9_-]{20,}/, /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bxox[abps]-[A-Za-z0-9-]{10,}/, /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./,
];
const PII = [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, /(?<![\w.+])(?:\+84|0)(?:\d[ .-]?){8}\d(?![\w.])/];
const UNSAFE_COMMAND = [
  /\|\s*(sh|bash|zsh|pwsh|powershell|iex|python[0-9.]*|node)\b/i, /\$\(/, /`/, /\bsudo\b/, /\beval\b/,
  /Invoke-Expression/i, /\brm\s+-[a-z]*r[a-z]*f/i, /chmod\s+777/, /base64\s+(-d|--decode)/, /;\s*\S/,
  /--share\b/, // opt-in tunnel: never in a default recipe step
  /\b(curl|wget)\b[^|]*\|/,
];

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}
export function sha256File(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

const SAFE_NAME = /^[a-z0-9][a-z0-9-]{1,62}$/;

/** Load the repository. Only files matching the fixed layout are read; other names are reported. */
export function load(root) {
  const errors = [];
  const repo = { root, categories: [], entries: [], recipes: [], cases: [] };
  const cat = join(root, 'catalog', 'categories.json');
  repo.categories = existsSync(cat) ? readJson(cat).categories : [];
  const dir = (p) => (existsSync(join(root, p)) ? readdirSync(join(root, p)).sort() : []);
  for (const f of dir('catalog/entries')) {
    if (!/^[a-z0-9][a-z0-9-]{1,62}\.json$/.test(f)) { errors.push(err('layout', `catalog/entries/${f}`, 'unexpected file name')); continue; }
    repo.entries.push({ file: `catalog/entries/${f}`, data: parse(join(root, 'catalog/entries', f), errors) });
  }
  for (const d of dir('recipes')) {
    if (!SAFE_NAME.test(d) || !statSync(join(root, 'recipes', d)).isDirectory()) { errors.push(err('layout', `recipes/${d}`, 'unexpected name')); continue; }
    const f = join(root, 'recipes', d, 'recipe.json');
    if (!existsSync(f)) { errors.push(err('layout', `recipes/${d}`, 'missing recipe.json')); continue; }
    repo.recipes.push({ file: `recipes/${d}/recipe.json`, dir: d, data: parse(f, errors) });
  }
  for (const d of dir('cases')) {
    if (d === 'README.md' || d === '_template') continue;
    if (!/^case-[0-9]{8}-[a-z0-9-]{2,60}$/.test(d)) { errors.push(err('layout', `cases/${d}`, 'unexpected name')); continue; }
    const f = join(root, 'cases', d, 'case.json');
    if (!existsSync(f)) { errors.push(err('layout', `cases/${d}`, 'missing case.json')); continue; }
    repo.cases.push({ file: `cases/${d}/case.json`, dir: d, data: parse(f, errors) });
  }
  repo.apps = [];
  for (const f of dir('catalog/apps')) {
    if (!/^[a-z0-9][a-z0-9-]{1,62}\.json$/.test(f)) { errors.push(err('layout', `catalog/apps/${f}`, 'unexpected file name')); continue; }
    repo.apps.push({ file: `catalog/apps/${f}`, data: parse(join(root, 'catalog/apps', f), errors) });
  }
  for (const [k, f] of [['campaign', 'catalog/campaign.json'], ['scoreboard', 'catalog/scoreboard.json']]) {
    repo[k] = existsSync(join(root, f)) ? { file: f, data: parse(join(root, f), errors) } : null;
  }
  return { repo, errors };
}

function parse(file, errors) {
  try { return readJson(file); } catch (e) { errors.push(err('json', file, e.message)); return null; }
}
export function err(code, where, message) { return { code, where, message }; }

// ---------- JSON Schema subset ----------
export function validateSchema(schema, value, where = '$', root = schema, out = []) {
  if (schema.$ref) {
    const name = schema.$ref.replace('#/$defs/', '');
    return validateSchema(root.$defs[name], value, where, root, out);
  }
  if ('const' in schema && value !== schema.const) out.push(`${where}: must be ${JSON.stringify(schema.const)}`);
  if (schema.enum && !schema.enum.includes(value)) out.push(`${where}: must be one of ${schema.enum.join(', ')}`);
  if (schema.type) {
    const types = [].concat(schema.type);
    const t = value === null ? 'null' : Array.isArray(value) ? 'array' : Number.isInteger(value) ? 'integer' : typeof value;
    const ok = types.some((x) => x === t || (x === 'number' && t === 'integer'));
    if (!ok) { out.push(`${where}: expected ${types.join('|')}, got ${t}`); return out; }
  }
  if (value === null) return out;
  if (typeof value === 'string') {
    if (schema.minLength != null && value.length < schema.minLength) out.push(`${where}: shorter than ${schema.minLength}`);
    if (schema.maxLength != null && value.length > schema.maxLength) out.push(`${where}: longer than ${schema.maxLength}`);
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)) out.push(`${where}: does not match ${schema.pattern}`);
  }
  if (typeof value === 'number') {
    if (schema.minimum != null && value < schema.minimum) out.push(`${where}: below ${schema.minimum}`);
    if (schema.maximum != null && value > schema.maximum) out.push(`${where}: above ${schema.maximum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems != null && value.length < schema.minItems) out.push(`${where}: fewer than ${schema.minItems} items`);
    if (schema.maxItems != null && value.length > schema.maxItems) out.push(`${where}: more than ${schema.maxItems} items`);
    if (schema.uniqueItems && new Set(value.map((v) => JSON.stringify(v))).size !== value.length) out.push(`${where}: duplicate items`);
    if (schema.items) value.forEach((v, i) => validateSchema(schema.items, v, `${where}[${i}]`, root, out));
  } else if (typeof value === 'object') {
    for (const k of schema.required ?? []) if (!(k in value)) out.push(`${where}: missing ${k}`);
    for (const [k, v] of Object.entries(value)) {
      if (schema.properties?.[k]) validateSchema(schema.properties[k], v, `${where}.${k}`, root, out);
      else if (schema.additionalProperties === false) out.push(`${where}: unknown property ${k}`);
    }
  }
  return out;
}

// ---------- string walks ----------
function strings(value, path = '$', out = []) {
  if (typeof value === 'string') out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}

export function checkUrl(u) {
  // Check the raw text first: the URL parser silently resolves /../ and %2e%2e.
  if (/\/\.{1,2}(\/|$|\?|#)|%2e|\\/i.test(u)) return 'path traversal in URL';
  let url;
  try { url = new URL(u); } catch { return 'not a URL'; }
  if (url.protocol !== 'https:') return 'must be https';
  if (url.username || url.password) return 'credentials in URL';
  if (!ALT_HOSTS.has(url.hostname)) return `host ${url.hostname} not in allowlist`;
  return null;
}
export function checkPath(p) {
  if (p.startsWith('/') || /^[A-Za-z]:/.test(p) || p.includes('\\')) return 'absolute path';
  if (p.replace(/\/$/, '').split('/').some((s) => s === '..' || s === '.' || s === '')) return 'path traversal or empty segment';
  return null;
}

// ---------- the whole check ----------
export function check(root, schemas) {
  const { repo, errors } = load(root);
  const ids = new Map();
  const seen = (kind, id, file) => {
    if (!id) return;
    if (ids.has(id)) errors.push(err('duplicate-id', file, `${kind} id "${id}" already used in ${ids.get(id)}`));
    else ids.set(id, file);
  };
  const catIds = new Set(repo.categories.map((c) => c.id));
  const entries = new Map(); const recipes = new Map(); const cases = new Map();

  for (const [kind, list, schema, map] of [
    ['entry', repo.entries, schemas.entry, entries], ['recipe', repo.recipes, schemas.recipe, recipes], ['case', repo.cases, schemas.case, cases],
  ]) {
    for (const item of list) {
      if (!item.data) continue;
      for (const m of validateSchema(schema, item.data)) errors.push(err('schema', item.file, m));
      const id = item.data.id;
      seen(kind, id, item.file);
      const expected = kind === 'entry' ? item.file.replace(/^catalog\/entries\//, '').replace(/\.json$/, '') : item.dir;
      if (id && id !== expected) errors.push(err('layout', item.file, `id "${id}" does not match its file or folder name "${expected}"`));
      map.set(id, item);
      contentChecks(item, errors);
    }
  }

  for (const { file, data: e } of repo.entries) {
    if (!e) continue;
    if (!catIds.has(e.category)) errors.push(err('ref', file, `unknown category ${e.category}`));
    for (const a of e.alternatives ?? []) {
      const bad = checkUrl(a.url); if (bad) errors.push(err('url', file, `${a.url}: ${bad}`));
      if (a.license?.class === 'osi' && !a.license.spdx) errors.push(err('license', file, `${a.name}: class osi needs an SPDX id`));
    }
    let best = -9;
    for (const rid of e.recipe_ids ?? []) {
      const r = recipes.get(rid);
      if (!r) { errors.push(err('ref', file, `unknown recipe ${rid}`)); continue; }
      if (r.data.entry_id !== e.id) errors.push(err('ref', file, `recipe ${rid} belongs to ${r.data.entry_id}`));
      best = Math.max(best, STATUS_RANK[r.data.status] ?? -9);
    }
    const rank = STATUS_RANK[e.status];
    if (rank > 0 && rank > best) errors.push(err('claim', file, `entry status ${e.status} is higher than its best recipe`));
    for (const p of e.evidence_refs ?? []) pathRef(root, file, p, errors);
  }

  for (const { file, data: r } of repo.recipes) {
    if (!r) continue;
    const entry = entries.get(r.entry_id);
    if (!entry) errors.push(err('ref', file, `unknown entry ${r.entry_id}`));
    else if (!entry.data.recipe_ids.includes(r.id)) errors.push(err('ref', file, `entry ${r.entry_id} does not list this recipe`));
    for (const u of r.upstreams ?? []) { const bad = checkPath(u.path); if (bad) errors.push(err('path', file, `${u.path}: ${bad}`)); }
    for (const s of r.steps ?? []) {
      if (s.command == null) continue;
      for (const re of UNSAFE_COMMAND) if (re.test(s.command)) errors.push(err('unsafe-command', file, `"${s.command}" matches ${re}`));
    }
    const rank = STATUS_RANK[r.status];
    if (rank >= STATUS_RANK.documented && (r.upstreams ?? []).some((u) => !u.commit)) errors.push(err('claim', file, `${r.status} needs every upstream pinned to a full commit`));
    if (r.verification === 'passed' && !(r.evidence_refs ?? []).length) errors.push(err('claim', file, 'verification passed without evidence'));
    if (VERIFIED.has(r.status)) {
      if (r.verification !== 'passed') errors.push(err('claim', file, `${r.status} needs verification "passed"`));
      const need = { 'demo-verified': ['demo', 'pilot', 'replacement'], 'pilot-accepted': ['pilot', 'replacement'], 'replacement-confirmed': ['replacement'] }[r.status];
      const ok = (r.evidence_refs ?? []).some((p) => {
        const c = cases.get(p.replace(/^cases\//, '').replace(/\/case\.json$/, ''));
        return c && c.data.recipe_id === r.id && c.data.result === 'pass' && need.includes(c.data.kind);
      });
      if (!ok) errors.push(err('claim', file, `${r.status} needs a passing case of kind ${need.join('|')} for this recipe`));
    }
    for (const p of r.evidence_refs ?? []) pathRef(root, file, p, errors);
  }

  for (const { file, data: c } of repo.cases) {
    if (!c) continue;
    if (!entries.has(c.entry_id)) errors.push(err('ref', file, `unknown entry ${c.entry_id}`));
    const r = recipes.get(c.recipe_id);
    if (!r) errors.push(err('ref', file, `unknown recipe ${c.recipe_id}`));
    else if (r.data.entry_id !== c.entry_id) errors.push(err('ref', file, 'recipe and entry do not match'));
    const a = c.acceptance ?? {};
    if (a.passed + a.failed + a.skipped !== a.total) errors.push(err('acceptance', file, 'passed + failed + skipped must equal total'));
    if (c.result === 'pass' && (a.total === 0 || a.failed > 0 || a.skipped > 0 || a.passed !== a.total)) errors.push(err('acceptance', file, 'a pass needs every acceptance check run and passed (no skipped)'));
    if (c.result !== 'pass' && !(c.failures ?? []).length) errors.push(err('acceptance', file, 'a fail or blocked case must say why'));
    if (c.kind === 'replacement') {
      const rp = c.replacement;
      if (!rp) errors.push(err('claim', file, 'replacement case needs replacement proof'));
      else if (!rp.migration_accepted || !rp.rollback_plan || !rp.backup_restore_tested) errors.push(err('claim', file, 'replacement needs accepted migration, rollback plan and tested backup/restore'));
    } else if (c.replacement) errors.push(err('claim', file, 'only a replacement case may carry replacement proof'));
    if (c.cost) {
      const k = c.cost;
      if (k.provenance === 'measured' && (k.previous_recurring == null || k.new_recurring == null)) errors.push(err('savings', file, 'measured cost needs previous and new recurring amounts'));
      if (k.provenance !== 'measured' && !(k.assumptions ?? []).length) errors.push(err('savings', file, 'estimated or unknown cost must list assumptions'));
    }
    const t = c.timer ?? {};
    if (t.total_seconds != null) {
      const parts = [t.setup_seconds, t.build_seconds, t.check_seconds, t.approval_wait_seconds].filter((x) => x != null);
      const sum = parts.reduce((s, x) => s + x, 0);
      if (sum > t.total_seconds + 1) errors.push(err('timer', file, `parts (${sum}s) exceed total (${t.total_seconds}s)`));
    }
    if (c.model?.used === false && c.model.tokens) errors.push(err('schema', file, 'no model used but tokens recorded'));
    for (const ev of c.evidence ?? []) {
      const bad = checkPath(ev.path); if (bad) { errors.push(err('path', file, `${ev.path}: ${bad}`)); continue; }
      const f = join(root, ev.path);
      if (!existsSync(f)) errors.push(err('evidence', file, `missing ${ev.path}`));
      else if (sha256File(f) !== ev.sha256) errors.push(err('evidence', file, `sha256 mismatch for ${ev.path}`));
    }
    if (c.result === 'pass' && !(c.evidence ?? []).length) errors.push(err('evidence', file, 'a pass needs at least one evidence file'));
  }

  // ---------- app profiles ----------
  const appIds = new Set();
  for (const item of repo.apps) {
    const { file, data: a } = item;
    if (!a) continue;
    for (const m of validateSchema(schemas.app, a)) errors.push(err('schema', file, m));
    seen('app', a.id, file); appIds.add(a.id);
    if (a.id && `catalog/apps/${a.id}.json` !== file) errors.push(err('layout', file, `id "${a.id}" does not match its file name`));
    contentChecks(item, errors);
    for (const q of a.quickstart ?? []) if (q.command) for (const re of UNSAFE_COMMAND) if (re.test(q.command)) errors.push(err('unsafe-command', file, `"${q.command}" matches ${re}`));
    for (const cap of a.capabilities ?? []) {
      if (!cap.verified_by) continue;
      const c = cases.get(cap.verified_by);
      if (!c) errors.push(err('ref', file, `${cap.name}: unknown case ${cap.verified_by}`));
      else if (c.data.result !== 'pass') errors.push(err('claim', file, `${cap.name}: verified_by must name a passing case`));
      if (!['ready', 'partial'].includes(cap.status)) errors.push(err('claim', file, `${cap.name}: a ${cap.status} capability cannot be verified by a case`));
    }
    const v = a.verification ?? {};
    for (const id of v.cases ?? []) if (!cases.has(id)) errors.push(err('ref', file, `unknown case ${id}`));
    if (v.status === 'passed' && !(v.cases ?? []).some((id) => cases.get(id)?.data.result === 'pass')) errors.push(err('claim', file, 'verification passed needs a passing case'));
    if (a.license?.class === 'none-declared' && v.status === 'passed') errors.push(err('license', file, 'an app with no declared license cannot be marked passed for reuse'));
  }
  for (const item of repo.apps) for (const i of item.data?.integrations ?? []) if (!appIds.has(i.to)) errors.push(err('ref', item.file, `integration to unknown app ${i.to}`));

  // ---------- campaign: figures are targets until evidence says otherwise ----------
  if (repo.campaign?.data) {
    const { file, data: k } = repo.campaign;
    contentChecks(repo.campaign, errors);
    for (const f of k.figures ?? []) {
      if (!['target', 'measured', 'estimated', 'unknown'].includes(f.state)) errors.push(err('schema', file, `figure ${f.id}: unknown state ${f.state}`));
      if (f.state === 'measured' && !(f.evidence ?? []).length) errors.push(err('claim', file, `figure ${f.id}: measured needs evidence`));
      for (const p of f.evidence ?? []) pathRef(root, file, p, errors);
    }
    // Owner 2026-12-15: the hero carries no target footnote (approved slogans). A qualifier, when present, must still say target.
    if ((k.figures ?? []).some((f) => f.state !== 'measured')) {
      for (const lang of ['en', 'vi']) if (k.hero?.[lang]?.qualifier && !/target|mục tiêu/i.test(k.hero[lang].qualifier)) errors.push(err('claim', file, `hero.${lang}.qualifier must say the figures are targets while any figure is not measured`));
    }
    for (const it of k.ownership?.items ?? []) for (const id of it.apps ?? []) if (!appIds.has(id)) errors.push(err('ref', file, `ownership ${it.id}: unknown app ${id}`));
    const less = (k.three_less ?? []).map((x) => x.id).join(',');
    if (less !== 'rebuilding,rewriting,rediscovery') errors.push(err('claim', file, 'three_less must be exactly rebuilding, rewriting, rediscovery in that order'));
  }

  // ---------- token scoreboard: no measured claim without the runs behind it ----------
  if (repo.scoreboard?.data) {
    const { file, data: s } = repo.scoreboard;
    for (const m of validateSchema(schemas.scoreboard, s)) errors.push(err('schema', file, m));
    contentChecks(repo.scoreboard, errors);
    for (const row of s.rows ?? []) {
      const w = `row ${row.id}`;
      if (row.config) pathRef(root, file, row.config, errors);
      for (const side of ['baseline', 'reuse']) {
        const a = row[side] ?? {};
        if (a.passing_runs > (a.run_ids ?? []).length) errors.push(err('scoreboard', file, `${w}: ${side} counts more passing runs than run ids`));
        if (row.state !== 'measured' && a.tokens === 0) errors.push(err('scoreboard', file, `${w}: ${side} tokens 0 without a measurement; unknown is null, not zero`));
      }
      if (row.state === 'measured') {
        const b = row.baseline ?? {}; const r = row.reuse ?? {};
        if (b.passing_runs < 5 || r.passing_runs < 5) errors.push(err('scoreboard', file, `${w}: measured needs >= 5 passing runs per arm`));
        if (!(b.tokens > 0) || r.tokens == null) errors.push(err('scoreboard', file, `${w}: measured needs baseline and reuse token totals (baseline > 0)`));
        if (row.same_scope !== true) errors.push(err('scoreboard', file, `${w}: measured needs the same task, model, tools and acceptance (same_scope true)`));
        if (!row.model) errors.push(err('scoreboard', file, `${w}: measured needs the model name`));
        if (b.tokens > 0 && r.tokens != null) {
          const want = Math.round(1000 * (1 - r.tokens / b.tokens)) / 10;
          if (row.reduction_pct == null || Math.abs(row.reduction_pct - want) > 0.1) errors.push(err('scoreboard', file, `${w}: reduction_pct must be ${want} by the formula`));
        }
      } else if (row.reduction_pct != null) errors.push(err('scoreboard', file, `${w}: only a measured row may state a reduction`));
    }
  }
  return { repo, errors };
}

function pathRef(root, file, p, errors) {
  const bad = checkPath(p);
  if (bad) errors.push(err('path', file, `${p}: ${bad}`));
  else if (!existsSync(join(root, p))) errors.push(err('ref', file, `missing ${p}`));
}

function contentChecks(item, errors) {
  for (const [where, s] of strings(item.data)) {
    for (const re of INJECTION) if (re.test(s)) errors.push(err('injection', item.file, `${where} matches ${re}`));
    for (const re of SECRET) if (re.test(s)) errors.push(err('secret', item.file, `${where} looks like a secret`));
    if (!where.endsWith('.command')) for (const re of PII) if (re.test(s)) errors.push(err('pii', item.file, `${where} looks like an e-mail or phone number`));
    const low = s.toLowerCase();
    for (const f of FORBIDDEN_CLAIMS) if (low.includes(f.toLowerCase())) errors.push(err('claim', item.file, `${where} uses forbidden claim "${f}"`));
  }
}

export function loadSchemas(root) {
  return {
    entry: readJson(join(root, 'schemas/entry.schema.json')),
    recipe: readJson(join(root, 'schemas/recipe.schema.json')),
    case: readJson(join(root, 'schemas/case.schema.json')),
    app: readJson(join(root, 'schemas/app.schema.json')),
    scoreboard: readJson(join(root, 'schemas/scoreboard.schema.json')),
  };
}
