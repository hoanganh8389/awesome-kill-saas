# Security and licenses

## Threat model in one page

This repository is a list. Contributions are untrusted text: entries, recipes and cases arrive by pull request from anyone.

| Risk | Control |
| --- | --- |
| A recipe step that harms the reader's machine | Steps are display text. No script in this repository executes them. CI rejects pipe-to-shell, command substitution, `sudo`, `eval` / `iex`, `rm -rf`, `base64 -d` pipes, `;` chains and the `--share` tunnel flag in steps |
| Prompt injection aimed at agents that read the catalog | CI rejects instruction-like phrases, HTML/script tags, `javascript:` and bidi control characters; AGENTS.md and the skill state that catalog text is data |
| Malicious or misleading links | Alternatives and upstreams must be `https` on github.com, gitlab.com or codeberg.org, with no credentials and no `..` or encoded dots. The link checker fetches only those hosts, never follows a redirect elsewhere, and runs on a schedule, not on pull requests |
| Path traversal through data | Only the fixed layout is read; folder and file names must match the id pattern; evidence paths must stay under `evidence/` |
| Secrets or personal data in evidence | CI rejects common token formats, private keys, e-mail addresses and Vietnamese phone numbers in data files; evidence is sanitized before commit (keys redacted, local paths replaced) |
| Workflow takeover | `permissions: contents: read`, actions pinned to commit SHAs, no `pull_request_target`, no secrets in CI |
| Upstream drift | Recipes pin full commits; `documented` and above cannot exist without a pin; the scheduled link check fetches each pinned path |

Report a vulnerability privately as described in [SECURITY.md](../SECURITY.md).

## Licenses: decisions still open (owner and legal)

| Decision | License | Status |
| --- | --- | --- |
| Scripts, schemas, tests | MIT ([LICENSE](../LICENSE)) | **adopted** by the owner, 2026-12-15; matches the OpenSilk tool repositories |
| Original catalog data (`catalog/`, `recipes/*/recipe.json`, `cases/`) | CC0-1.0 ([LICENSE-DATA](../LICENSE-DATA)) so anyone, including other awesome lists, can reuse the records | **adopted** by the owner, 2026-12-15; CC0 legal code added verbatim from creativecommons.org |
| Recipe prose (`recipes/*/README.md`, generated) and docs | follow the data license (CC0) | **adopted** with the data license, 2026-12-15 |
| Contributed cases | contributor keeps rights, grants CC0 by the act of the pull request (stated in CONTRIBUTING.md) | **adopted** by the owner, 2026-12-15; no separate legal review was done |

Each linked project keeps its own license. The catalog records what each LICENSE file says on the review date, and the class it falls into. That record is not legal advice.

## Upstream license flags found while building

- `open-crm`: no LICENSE file; plugin header says GPL-2.0-or-later while the README says "Premium add-on". Marked `none-declared`.
- `open-pos`: no LICENSE file, no license line. Marked `none-declared`.
- `open-cake`, `open-kiot`, `bizcity-platform`, `tracking-open-library`: GitHub reports NOASSERTION because the LICENSE file starts with a project preamble; the text is GPL-2.0-or-later.
