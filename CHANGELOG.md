# Changelog

## 0.1.0 — unreleased (local release candidate, 2026-12-15)

- Catalog: 27 workflows in 10 categories, 14 recipes, original records with license class per alternative.
- Schemas `aks_entry@1`, `aks_recipe@1`, `aks_case@1`; zero-dependency validator and deterministic generator (READMEs, `catalog/index.json`, `llms.txt`, recipe pages, SaaS Kill Ledger).
- First recorded runs: `task-tracker-html` (one failed run caused by the check itself, then cold and warm passes) and `quotation-from-screenshot` (cold pass). Both recipes are demo-verified on synthetic data.
- Thin `kill-one-saas` skill delegating route choice to AgentLess v0.1.1.
- CI: validate, drift, tests; scheduled bounded link check.
