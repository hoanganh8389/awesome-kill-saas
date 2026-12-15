# Claims policy

The campaign copy lives in one file, [catalog/campaign.json](../catalog/campaign.json), and the README hero is generated from it. Hero (owner decision, 2026-12-15): **"KILL SAAS NOW. / 10 minutes. 90% done. / If you want."**; VI **"Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn."**; then **"Aim for up to 90% fewer AI tokens."** and **"Kill the subscription. Own your business."** The earlier line "10 minutes. Kill one SaaS. If you want." stays as a CTA. Each part is limited:

- **Where the definitions live:** the README hero shows the approved slogans without a footnote (owner decision 2026-12-15). The definitions below still govern every other line and every measured statement.
- **10 minutes** is a challenge **target** for a scoped first workflow. It becomes a measured statement only for a recipe that has recorded passing runs, and then it is quoted with n, the start mode (cold or warm), what was preinstalled, and a link to the [ledger](LEDGER.md). Never "guaranteed", never for a full migration.
- **Kill one SaaS** means stop renting one workflow when that is right for you. It never means sabotage, scraping a service, bypassing access controls, or claiming affiliation. Some hosted products are the best choice.
- **If you want**: no forced sign-up, star, telemetry, framework or cloud.
- **90% done** (also "Start with 90% done") is a **design target** for how much common groundwork the reusable foundation covers in a typical scope. It is not a measured fraction of any application.
- **Aim for up to 90% fewer AI tokens** is a **benchmark target** on selected comparable accepted workflows. It becomes a number only from opensilk-benchmarks receipts with ≥ 5 passing runs per arm, on the same task, model, tools and acceptance, net of skill loading, retrieval, retries and verification. It is **never inferred from the 90% foundation target**.
- **Kill the subscription. Own your business.** A synthetic demo is never called a cancelled SaaS; only a `replacement` case with proof counts.
- **Customers, sales and numbers** are where this list starts. Nothing here says these categories are a majority of all SaaS ([market research](research/MARKET-ENTRY.md)).
- The campaign headline is kept apart from OpenSilk's own claims hierarchy (category → Agent Less → Three Less → Open Neuralese (draft) → Dual Trust → Business Silks → public evidence → Zero Friction): the generated OpenSilk blocks are left as the growth tool writes them.

## Rules enforced by CI (`npm run validate`)

| Rule | Check |
| --- | --- |
| A label never exceeds its evidence | `documented` needs every upstream pinned to a 40-character commit; `demo-verified` and above need `verification: passed` and a passing case of the right kind; an entry cannot outrank its best recipe |
| A pass is a full pass | `passed + failed + skipped = total`; a pass has no failed or skipped check; a fail or blocked case states why |
| Evidence is real | every evidence file exists, sits under `evidence/`, and matches its sha256 |
| A replacement is proven | kind `replacement` needs proof (cancellation or downgrade receipt, or a labelled attestation), an accepted migration, a rollback plan and a tested backup/restore |
| Savings are honest | `measured` cost needs previous and new recurring amounts; `estimated` or `unknown` must list assumptions; the ledger shows only measured savings, per currency, never summed across currencies |
| Unknown stays unknown | timer parts and tokens are `null` when not measured; parts cannot exceed the total |
| Campaign figures stay targets | every figure in `catalog/campaign.json` has a state; `measured` needs evidence; while any figure is not measured, both hero qualifiers must say "target" / "mục tiêu"; Three Less is exactly Rebuilding → Rewriting → Rediscovery |
| Token scoreboard | a row is `measured` only with ≥ 5 passing runs per arm (run ids listed), baseline and reuse token totals, `same_scope: true` and a model; `reduction_pct` must equal `100 × (1 − reuse / baseline)`; any other row states no reduction; unknown tokens are `null`, never 0 |
| App profiles | a capability can be verified only by a passing case, and only when it is ready or partial; an app with no declared license is never `passed` |
| README wording | every line with "90%" has target / aim / goal (or mục tiêu / hướng tới) within three lines; no "majority of all SaaS" (tests/claims.test.mjs) |
| No forbidden wording | e.g. "drop-in replacement", "full parity", "100% compatible", "saves 90%", "10x faster", "completely free" (subset of opensilk-growth `claimsPolicy.forbidden`, plus parity claims) |

## Rules for people (review)

- License cost is not total cost: hosting, backups, maintenance, AI usage and migration are real costs.
- "Open source" only for OSI-approved licenses. Business Source, Elastic, Sustainable Use and similar licenses are **source-available**, and the catalog labels them that way.
- A product name only describes scope (`saas_examples`). No logos, no trademarks in titles, no "alternative to X" claims of equivalence.
- A self-reported case is labelled `self-reported` until someone reproduces it. Stars, clones and forks are reach, never evidence of a replacement.
- OpenSilk statements follow opensilk-growth `brand/messaging.json`: "90%" is a design target; Open Neuralese is a draft; benchmark comparisons need ≥ 5 passing runs per arm in opensilk-benchmarks.
- Campaign D30 / D90 numbers in planning documents are **targets, not forecasts**, and are not published as results.
