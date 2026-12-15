# Claims policy

The campaign line is **"10 minutes. Kill one SaaS. If you want."** Each part of it is limited:

- **10 minutes** is a challenge **target** for a scoped first workflow. It becomes a measured statement only for a recipe that has recorded passing runs, and then it is quoted with n, the start mode (cold or warm), what was preinstalled, and a link to the [ledger](LEDGER.md). Never "guaranteed", never for a full migration.
- **Kill one SaaS** means stop renting one workflow when that is right for you. It never means sabotage, scraping a service, bypassing access controls, or claiming affiliation. Some hosted products are the best choice.
- **If you want**: no forced sign-up, star, telemetry, framework or cloud.

## Rules enforced by CI (`npm run validate`)

| Rule | Check |
| --- | --- |
| A label never exceeds its evidence | `documented` needs every upstream pinned to a 40-character commit; `demo-verified` and above need `verification: passed` and a passing case of the right kind; an entry cannot outrank its best recipe |
| A pass is a full pass | `passed + failed + skipped = total`; a pass has no failed or skipped check; a fail or blocked case states why |
| Evidence is real | every evidence file exists, sits under `evidence/`, and matches its sha256 |
| A replacement is proven | kind `replacement` needs proof (cancellation or downgrade receipt, or a labelled attestation), an accepted migration, a rollback plan and a tested backup/restore |
| Savings are honest | `measured` cost needs previous and new recurring amounts; `estimated` or `unknown` must list assumptions; the ledger shows only measured savings, per currency, never summed across currencies |
| Unknown stays unknown | timer parts and tokens are `null` when not measured; parts cannot exceed the total |
| No forbidden wording | e.g. "drop-in replacement", "full parity", "100% compatible", "saves 90%", "10x faster", "completely free" (subset of opensilk-growth `claimsPolicy.forbidden`, plus parity claims) |

## Rules for people (review)

- License cost is not total cost: hosting, backups, maintenance, AI usage and migration are real costs.
- "Open source" only for OSI-approved licenses. Business Source, Elastic, Sustainable Use and similar licenses are **source-available**, and the catalog labels them that way.
- A product name only describes scope (`saas_examples`). No logos, no trademarks in titles, no "alternative to X" claims of equivalence.
- A self-reported case is labelled `self-reported` until someone reproduces it. Stars, clones and forks are reach, never evidence of a replacement.
- OpenSilk statements follow opensilk-growth `brand/messaging.json`: "90%" is a design target; Open Neuralese is a draft; benchmark comparisons need ≥ 5 passing runs per arm in opensilk-benchmarks.
- Campaign D30 / D90 numbers in planning documents are **targets, not forecasts**, and are not published as results.
