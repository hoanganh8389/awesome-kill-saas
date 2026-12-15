# Changelog

## Unreleased

- Hero (owner decision 2026-12-15): the README carries no target footnote under the hero and no ten-minute disclaimer under the links. The hero lines are approved slogans (growth `claimsPolicy.approvedSlogans`). Figures stay `target` in `catalog/campaign.json`; this page still defines them.

## 0.2.0 — published 2026-12-15 (spec v0.3)

- Hero (owner decision): KILL SAAS NOW. The banner and the ownership list come from the opensilk-growth `campaign` block; the target note, where to start, and Three Less come from `catalog/campaign.json`. The repo's own hero SVGs were removed.
- Licenses adopted: MIT for scripts, CC0-1.0 for data (verbatim legal code).

- Domain-first catalog: Customers (CRM), Sales (POS) and Numbers (accounting) first, 5 entries each; 30 entries and 19 recipes in total. file-sharing, web-analytics and time-tracking were dropped.
- Campaign copy lives in one file, `catalog/campaign.json`: the hero, figures with claim states, the four ownership promises and the Three Less table. The README hero is generated from it, with an SVG card in EN and VI.
- Core app profiles (`catalog/apps/`, generated `docs/apps/`) for Open Cake, Open-Kiot, Open POS, Open-Kế toán and OpenSilk.
- Domain proofs on synthetic data, running the upstream apps' own tests at pinned commits:
  - Open Cake identity: pass 4/4, 44 tests.
  - Open-Kiot sale: pass 4/4, 53 tests.
  - Open-Kế toán ledger: harness error, then fail 3/4 under the CI app role, then pass 4/4 as the database owner.
  - Bank reconciliation skill: pass 4/4.
- Connected-journey status, link by link: `docs/JOURNEY.md`.
- Market research: `docs/research/MARKET-ENTRY.md` and `market-entry.json`, with 18 vendors and sources checked.
- Token Efficiency Scoreboard: `catalog/scoreboard.json` and `benchmarks/*.json`. All rows are not-run, because paid runs need approval.
- New CI rules and `tests/claims.test.mjs` reject measured claims without runs and figures without a target qualifier.

## 0.1.0 — superseded local release candidate (spec v0.1, 2026-12-15)

- Catalog: 27 workflows in 10 categories, 14 recipes, original records with license class per alternative.
- Schemas `aks_entry@1`, `aks_recipe@1`, `aks_case@1`; zero-dependency validator and deterministic generator (READMEs, `catalog/index.json`, `llms.txt`, recipe pages, SaaS Kill Ledger).
- First recorded runs: `task-tracker-html` (one failed run caused by the check itself, then cold and warm passes) and `quotation-from-screenshot` (cold pass). Both recipes are demo-verified on synthetic data.
- Thin `kill-one-saas` skill delegating route choice to AgentLess v0.1.1.
- CI: validate, drift, tests; scheduled bounded link check.
