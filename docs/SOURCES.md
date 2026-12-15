# Sources, pins and reuse matrix

Read on **2026-12-15**, from `origin/main` after `git fetch` (exported with `git archive`, no upstream code executed except where a case says so). Commit values are **full commit SHAs** of the tree that was read. The GitHub `commits/main` API returned a cached, older head for five repositories at the same moment; the fetched refs below are newer and authoritative.

Legend: **REUSE** link and use as is · **ADAPT** use with a stated change · **BUILD** made here because nothing upstream does it · **REFERENCE** cited for scope, not used at runtime · **BLOCKED** not reusable until the gap closes.

## OpenSilk and Bizcity upstreams

| Repo | Commit read | Release / package | License (LICENSE file) | Decision | Evidence and gaps |
| --- | --- | --- | --- | --- | --- |
| [agentless-skill](https://github.com/hoanganh8389/agentless-skill) | `94f4d4b8ad8e5ed1f5a7a9441821728d26c43d55` | tag v0.1.1 = this commit | MIT | **REUSE** for route choice, linked at the tag, never copied | v0.1.0 (`6a0d13242e3530487aaf351d29bf60bc7cdeb126`) → v0.1.1 changes only `skills/agentless/references/knowledge.md` (+18 lines); `SKILL.md` is byte-identical, so both are compatible. The spec's v0.1.0 / v0.1.1 discrepancy is already resolved upstream: open-silk `README.md:96` pins v0.1.1. Tested on Claude Code only (its README). |
| [html-to-anything](https://github.com/hoanganh8389/html-to-anything) | `2aa0964234e4a3f95daa8a2484b97046e0bb3f22` | npm `@bizcity/html-to-anything@0.3.0` (published 2026-12-11); tag v0.1.0 is 20 commits behind main | MIT | **REUSE** → recipe `task-tracker-html` **demo-verified**, `kpi-scorecard-html` documented | Ran the npm package (not the repo head) on `examples/notes/notes.html` (sha256 `e24f7fe7438885fc6d1f3918c445074baf1e9b3f72fa543c899ed8b176a08aff`); npm 0.3.0 vs repo head not diffed. Node ≥ 22.13. Hosted `<name>.bizcity.vn` is "coming". `--share` uses an outside tunnel. |
| [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything) | `06cbf84f319662ca191357ea2a84a85791083e98` | package.json 0.1.0, not on npm; tag v0.1.0 22 commits behind | MIT | **REUSE** → recipe `quotation-from-screenshot` **demo-verified** | Example app on open-silk 0.7.8 tarballs (`b880b16ec656566f672047ff1aaad85533a6d2bf`), Postgres 16. No lot or expiry in its stock example. Real-world screenshots, per-role verify and JSR: planned (its README). |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | `7751d6a18372be69178b0bf61232c27e089fb7f4` | package.json 0.2.0, not on npm; tag v0.2.0 32 commits behind | MIT | **REUSE** → recipe `quotation-from-excel` documented, **not run** | Refuses `.xlsm`, macros, external links, Power Query. Example app pins open-silk v0.7.0 tarballs. Recipe pins `npx -y github:…#<commit>` instead of the README's unpinned form (**ADAPT**). |
| [clone-everything](https://github.com/hoanganh8389/clone-everything) | `3e4754a716113be0f527c1e62680f4c2eb38fe45` | package.json **0.2.0** but only tag **v0.1.0** (50 commits behind); JSR `@opensilk/clone-everything` planned | MIT | **REUSE** → `contract-tracker-from-document`, `equipment-maintenance-from-document` documented, not run | The nine BusinessSpec contracts live here (`contracts/business-spec.schema.json`, README "The BusinessSpec: nine contracts"), not in bizcity-platform. Version/tag mismatch to fix upstream before pinning a release. |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | `7ced10a3c351be47ce16a787e1f055f40582606a` | plugin.json 0.2.0 | MIT | **REUSE** the skill format | Frontmatter `name` = folder, description 40–1024 chars containing "Use when" (`test/install.test.mjs`). Registration goes through opensilk-growth `registry/skills.json`. |
| [open-silk](https://github.com/hoanganh8389/open-silk) | `577d3251b7d954ce7db225bb70d99e3309cc338e` | v0.9.0 (`23bd2ae0…`), 3 commits behind main | GPL-2.0-or-later | **REFERENCE** (used indirectly through upstream examples) | UAR "Partial", authz "Partial", UIF and Documents available. README calls Open Neuralese `0.1.0-draft`; bizcity-platform's standard is `0.1.1-draft`: small upstream drift. |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | `39a864178d58099ad47e6f3e53206b197dc0c7f8` | v0.6.1 | GPL-2.0-or-later | **REUSE** → recipe `ledger-vouchers-open-ketoan` **demo-verified** (run2 4/4 as owner; run1 3/4 under the CI app role, see cases); `stock-lot-expiry-fefo` candidate | Lots and expiry in code: `db/migrations/0098_lo_hang.sql` (`item_lots`), `apps/api/src/modules/lots/lots.service.ts`, `apps/api/test/lo-hang.test.ts`. Ledger intake `bizcity_ledger_intake@1` shipped; period close partial, FIFO costing planned. No MISA parity claim. |
| [open-cake](https://github.com/hoanganh8389/open-cake) | `d77a60dc6208255135486b0cc41927e237b2f1f9` | v0.1.0 | GPL-2.0-or-later (GitHub API: NOASSERTION) | **REUSE** → recipe `crm-contacts-open-cake` **demo-verified** (44 upstream tests on Postgres) | Web app defaults to `createMockClient` (`apps/web/src/main.tsx`); Zalo not run end to end; order → POS → accounting tested against fakes. |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | `5d788aac142aab12cd9107090efc466a8038d7cf` | 0.0.0, no tags | GPL-2.0-or-later | **REUSE** → recipe `retail-checkout-open-kiot` **demo-verified** (53 upstream tests on Postgres) | Code is ahead of README: `kiot.sale.quote` / `kiot.sale.confirm` in `apps/api/src/actions/ban-hang.ts`, one transaction in `apps/api/src/ban-hang/ghi.ts`, 9 tests in `apps/api/test/ban-hang.test.ts`. Still no checkout screen and no ledger posting, so the catalog does **not** claim checkout. |
| [awesome-ke-toan](https://github.com/hoanganh8389/awesome-ke-toan) | `f34e53b88b66522ed9227b6130089cdc82177bfd` | — | MIT | **REUSE** → recipe `bank-reconciliation-skill` **demo-verified**; `receivables-aging-skill` documented | 315/315 repository tests passed in the bank-reconciliation case. Skills are released or tested per its own labels; which ones post to a ledger is not stated (backlog G10). |
| [open-crm](https://github.com/hoanganh8389/open-crm) | `306aead6b6cf47a19a9c16c8dd53e45e1957aee9` | plugin 1.0.0 | **no LICENSE file**; header GPL-2.0-or-later; README "Premium add-on" | **BLOCKED** for reuse | WordPress; needs `bizcity-twin-ai`. Listed as a reference only, license flagged. |
| [open-pos](https://github.com/hoanganh8389/open-pos) | `bdbb5f0f4f839371629b68193061d1946c77da9c` | Beta 1.0.5 | **none declared** | **BLOCKED** for reuse | WordPress multisite, needs open-ketoan bridge. |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) · [crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) · [erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) · [accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | `876cbafdfb4ba99163d4f3e3d57534a0992c9a8d` · `ebb63514fd79e0198f73bea98b2b3e69fbac27b0` · `768063aaed87b04f891ba3bef2b7e5b5e8dad628` · `1cb2bb475924ac73728724ec5827a5b0b9675d4e` | 0.1.0 each | MIT | **REFERENCE** (crm-kit → `crm-contacts-opensilk` candidate) | All four pin open-silk **v0.8.0-beta.22**, behind 0.9.0; erp/accounting kits pin open-ketoan v0.1.0 (current 0.6.1). Kits ship CLI + skills, no example app. `npx create-opensilk` planned. |
| [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) | `deee39f9997a298441f826aaa1d162a24d2526b8` | v0.2.0 | GPL-2.0-or-later | **REUSE** the Silk id format; Silk files stay in app repos | Silk Thread standard `docs/standard/BIZCITY-SILK-THREAD-v1.md` **0.2.0-draft**, Q-SILK-3 open; checker `node tools/silk.mjs check --repo <dir>`; id regex `^[a-z][a-z0-9-]*(\.[a-z][a-z0-9-]*)+$` (used for `silk_refs`). `schema/capability-learning` allows `_` after the first dot: upstream inconsistency. Open Neuralese `docs/standard/OPEN-NEURALESE-v1.md` 0.1.1-draft. |
| [tracking-open-library](https://github.com/hoanganh8389/tracking-open-library) | `5242bb84c64d30683d5e4604bc9e5bb96ed536f4` | — | GPL-2.0-or-later | **REFERENCE** | Seven asset types upstream: Business Silk, Function (implemented), Contract (partial), Framework, Workflow, Evidence, **Failure Knowledge** (planned). The build spec's list named "Skill" instead of "Failure Knowledge"; upstream governs. Listing a repo: topic `opensilk` + `.bizcity/open-agent.json` with `share.public = true`; read-only REST at `/wp-json/bizcity-library/v1/`. |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | `bc520bc843b837862883afd2a26c7d12c441f24c` | — | MIT | **REUSE** methodology only | **No formal runs**; 3 exploratory B05 receipts. Arms A–E planned; `tools/run.mjs` does not support C–E yet. ≥ 5 passing runs per arm before any published comparison (`METHODOLOGY.md:38`). B02 = lot/expiry (13 checks, no runs). Cases here are **not** benchmark runs. |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | `2b126abe7d1b4188ebad8becf0200b9878b0de53` | — | MIT | **REUSE** registry, claims policy, README blocks, audit | Proposed patch in [GROWTH-PATCH.md](GROWTH-PATCH.md). Precedent repo: [awesome-ke-toan](https://github.com/hoanganh8389/awesome-ke-toan) `f34e53b88b66522ed9227b6130089cdc82177bfd`, role `hub`. |

## Third-party alternatives

License read 2026-12-15 from the GitHub license API and, when it said `NOASSERTION`, from the LICENSE file itself. This is a reading, not legal advice. Commits are **not pinned**: every third-party entry stays **candidate** until a recipe pins a release and runs it.

| Project | License as read | Class |
| --- | --- | --- |
| Kanboard, BookStack, InvenTree, Umami, Open Source POS, Krayin CRM | MIT | OSI |
| Vikunja, Plane, Docmost, Documenso, DocuSeal, EspoCRM, listmonk, InvoiceShelf, Kimai, Zammad, FreeScout, Nextcloud Server, HeyForm, Atlas CMMS, SuiteCRM, Frappe CRM | AGPL-3.0 | OSI |
| OpenProject, ERPNext, Frappe HR, OrangeHRM, Easy!Appointments, NexoPOS | GPL-3.0 | OSI |
| GnuCash | GPL-2.0-or-later | OSI |
| Mautic | GPL-3.0-or-later (LICENSE.txt) | OSI |
| Apache Superset, Grist (grist-core) | Apache-2.0 | OSI |
| Odoo (odoo/odoo) | LGPL-3.0; Enterprise modules separate | OSI |
| Formbricks, Twenty, Metabase, Teable | AGPL core + commercial directories | open core |
| Chatwoot, Activepieces | MIT core + commercial directories | open core |
| Outline, Akaunting | Business Source License | source-available |
| Invoice Ninja | Elastic License 2.0 | source-available |
| n8n, NocoDB | Sustainable Use License | source-available |

Left out on purpose: `calcom/cal.com` now redirects to `calcom/cal.diy`; the relationship was not verified.

## External awesome lists (read for structure only, nothing copied)

[awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) (category navigation, contribution rules) · [awesome-oss-alternatives](https://github.com/RunaCapital/awesome-oss-alternatives) (SaaS → alternative mapping) · [awesome-open-source-saas-alternatives](https://github.com/Anil-matcha/awesome-open-source-saas-alternatives) (license metadata) · [awesome-self-host-saas-alternatives](https://github.com/SolvoHQ/awesome-self-host-saas-alternatives) (setup time, operating cost) · [sindresorhus/awesome guidelines](https://github.com/sindresorhus/awesome/blob/main/awesome.md). Every record here is original. No "Awesome" badge is shown: listing on sindresorhus/awesome has its own requirements (including repository age), and they were not checked.

## What was built here (BUILD) and why

| Piece | Why not upstream |
| --- | --- |
| `schemas/*.schema.json` (entry, recipe, case) | Campaign metadata. Not a Silk Thread, not a BusinessSpec, not a benchmark receipt; links to those by id and path. |
| `scripts/validate.mjs`, `scripts/generate.mjs`, `scripts/check-links.mjs` | Catalog checks and deterministic README / `llms.txt` / ledger. Zero dependencies, like awesome-ke-toan. |
| `evidence/harness/*` | Acceptance checks that drive the **published upstream** tools and run the upstream apps' **own** tests (`upstream-vitest-run.sh`). They contain no business rules. |
| `schemas/app.schema.json`, `catalog/apps/*` | Profiles the ownership promises link to; statuses read from upstream code and tests. |
| `schemas/scoreboard.schema.json`, `catalog/scoreboard.json`, `benchmarks/*` | A projection of opensilk-benchmarks plus run configs. No second benchmark engine. |
| `catalog/campaign.json` | One source for the campaign copy, so an owner decision on the hero changes one file. |
| `skills/kill-one-saas` | Thin entry point; route choice delegated to AgentLess. |
