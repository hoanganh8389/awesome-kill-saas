# Contributing

Thank you. A small, checked contribution is worth more than a long list.

## Ways to help

| You want to | Do |
| --- | --- |
| Ask for help leaving a SaaS workflow | Open a [replacement request](.github/ISSUE_TEMPLATE/request-replacement.yml). Do not include personal or customer data |
| Suggest an alternative or a workflow | Open an [entry suggestion](.github/ISSUE_TEMPLATE/suggest-entry.yml), or send a pull request adding `catalog/entries/<id>.json` |
| Add a recipe | Pull request with `recipes/<id>/recipe.json`. Start as `candidate`. `documented` needs every upstream pinned to a full commit |
| Share a run (opt-in) | Pull request with `cases/<case-id>/case.json` and sanitized evidence ([cases/README.md](cases/README.md)), or the [case form](.github/ISSUE_TEMPLATE/submit-case.yml) |
| Fix a fact, a license or a link | [Correction](.github/ISSUE_TEMPLATE/correction.yml), or a pull request |

Alternatives that have nothing to do with OpenSilk are welcome and are treated the same.

## Rules for entries

- Write your own description. Do not copy text from other lists or from vendor marketing.
- Link the source repository (`https://github.com/…`, `gitlab.com` or `codeberg.org`).
- Give the license as its LICENSE file states it, with the class: `osi`, `open-core`, `source-available`, `none-declared` or `unknown`. Not sure? Use `unknown`; a reviewer will check.
- Paid product names go in `saas_examples` only, to describe scope. No logos, no claims of equivalence.
- Disclose any affiliation with the product in the pull request.

## Before you open a pull request

```sh
npm run generate   # regenerate READMEs, index, llms.txt, recipe pages, ledger
npm test           # schema, references, claims, security, determinism
npm run check      # what CI runs
```

Node ≥ 22, no install needed. CI never runs commands from your contribution, and you should not either: recipe steps are text for people.

## Review

A maintainer checks the license class, the source's trust and maintenance, the paid/free distinction, and the scope wording. Status moves up only with evidence (see [docs/CLAIMS.md](docs/CLAIMS.md)).

By contributing you agree that your contribution is shared under the repository's licenses (scripts MIT; data license **proposed** as CC0, see [docs/SECURITY-AND-LICENSES.md](docs/SECURITY-AND-LICENSES.md)), and you follow the [code of conduct](CODE_OF_CONDUCT.md).
