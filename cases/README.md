# Cases

One folder per run: `cases/case-YYYYMMDD-<short-name>/case.json`, validated against [schemas/case.schema.json](../schemas/case.schema.json). Evidence goes in `evidence/runs/<case-id>/`, each file listed with its sha256. The [SaaS Kill Ledger](../docs/LEDGER.md) is generated from these files. Git history is the revision log.

Submitting is **opt-in**. Sanitize first: synthetic or redacted data only; no names, e-mail addresses, phone numbers, customer screenshots, exported records, keys, cookies or tokens; replace local paths. You need not publish confidential evidence to take part. Say what proof exists, and keep the proof itself private.

## Template

```json
{
  "schema_version": 1,
  "id": "case-20261231-my-short-name",
  "entry_id": "team-task-tracker",
  "recipe_id": "task-tracker-html",
  "kind": "demo",
  "scope": "What exactly was in scope, in one or two sentences.",
  "contributor": { "type": "github", "handle": "your-github-handle" },
  "recorded_at": "2026-12-31T09:00:00Z",
  "upstream_pins": [{ "repo": "owner/name", "commit": "<40-character commit>" }],
  "environment": { "os": "…", "node": "v22.x", "other": [] },
  "timer": {
    "mode": "cold",
    "start_boundary": "first command / first message to the agent",
    "end_boundary": "last acceptance check finished",
    "preinstalled": ["Node.js 22"],
    "setup_seconds": null, "build_seconds": null, "check_seconds": null,
    "approval_wait_seconds": null, "total_seconds": null
  },
  "model": { "used": false, "name": null, "tokens": null },
  "acceptance": { "passed": 0, "failed": 0, "skipped": 0, "total": 0 },
  "result": "fail",
  "failures": ["Why it failed or was blocked."],
  "evidence": [],
  "claim_status": "self-reported",
  "consent": { "public": true, "basis": "I ran this myself on synthetic data and agree to publish this record." },
  "limitations": [],
  "cost": null,
  "replacement": null
}
```

- `kind`: `demo` (synthetic), `pilot` (limited real use, owner accepted), `replacement` (see [docs/MIGRATION.md](../docs/MIGRATION.md)).
- `model.tokens`: `{ "input", "output", "cache_read", "cache_write" }` when your agent reports them; otherwise `null`.
- `claim_status`: `self-reported` unless a maintainer ran it (`maintainer-run`) or someone else reproduced it (`independently-reproduced`).
- Cost (optional): `{ "currency": "USD", "period": "year", "provenance": "measured|estimated|unknown", "previous_recurring": …, "new_recurring": …, "one_time": …, "assumptions": [] }`.
