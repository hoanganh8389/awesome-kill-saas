# Growth patch proposal and launch copy (spec v0.3)

Status (2026-12-15, owner approved): the repository is public with description and topics synced; growth PR [#63](https://github.com/hoanganh8389/opensilk-growth/pull/63) is open (patches 1–3 plus a registry update), not merged. GitHub Actions do not start on this account (billing lock), so CI here has not run on GitHub; the same checks pass locally. No paid AI was used.

Update, same day: growth main `c4eea7a` has the owner's VI line. PR #63 adds `campaign.published = true` (commit `abd6262`; the branch was merged with main, not force-pushed). The README now takes the `opensilk:campaign` block at the top and the new footer. The growth audit scores this repo 97/100 with 0 errors; the one warning left is `skill-brand`, kept on purpose. The numbers in §1 below are from before this update.

## 1. Separate patches

| # | Patch | Where | Status |
| --- | --- | --- | --- |
| 1 | Registry: `awesome-kill-saas`, role `hub` (precedent: awesome-ke-toan), `description: null` plus `proposedDescription`, metadata unmanaged until the repo exists | [growth-patches/0001](proposals/growth-patches/0001-feat-registry-register-awesome-kill-saas-role-hub-me.patch) | Local commit `2121c69` |
| 2 | Keywords: cluster `kill-saas`, primary phrase "open source SaaS alternatives" | [growth-patches/0002](proposals/growth-patches/0002-feat-keywords-kill-saas-cluster-primary-phrase-open-.patch) | Local commit `01470ef` |
| 3 | Skills: `kill-one-saas`, home `awesome-kill-saas`, need `solution-choice` | [growth-patches/0003](proposals/growth-patches/0003-feat-skills-kill-one-saas-home-awesome-kill-saas-nee.patch) | Local commit `7d18cdd` |
| 4 | Canonical messaging (campaign hero, qualifier) | [proposals/messaging-campaign-v0.3.md](proposals/messaging-campaign-v0.3.md), text only | Decided 2026-12-15: KILL SAAS NOW; VI "Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn."; "up to 90% fewer AI tokens" kept |
| 5 | Domain SEO/GEO pages and funnel | §3 below, text only | Proposal |
| 6 | Distribution (repo creation, sync, post) | §5 below | After approval only |

Patches 1–3 are on branch `feat/awesome-kill-saas` in the local worktree `d:/projects/opensilk-growth-aks`, **rebased on growth main `d2d7098`**, not pushed. `git am` them on growth main. The author e-mail is redacted in the files.

Checks on the rebased branch:
- `npm test`: 96/96 pass.
- `audit-readme --repo awesome-kill-saas`: **47/100 with 5 errors**:
  - 4 are the `campaign` and `footer` blocks, which this README deliberately does not take yet (see patch 4).
  - 1 is `claims-qualifier` on `docs/research/MARKET-ENTRY.md`. That file cites VECOM's measured "90% of enterprises use accounting software", which is a statistic and not our target. The audit cannot tell the two apart. Owner choice: an audit exception, or rewording the statistic.
  - Kept warning: `skill-brand`. A neutral finder that names OpenSilk in its description looks like a brand funnel.
- The previous base (`2b126ab`, before the campaign block existed) scored 97/100.
- `sync-metadata` dry run: "skip: not on GitHub yet".

Not in these patches, on purpose:
- `brand/messaging.json` and `automation/` belong to the other session.
- `campaign.published = true`: only after this repository is public.
- `entities.json`, `geo-prompts.json`, sitemap and the `opensilk-skills` mirror: after the repository exists and the owner decides.

## 2. Open Library, Silk and Evidence

- No new business capability was built here, so no Silk was written. Recipes reference upstream Silk ids (`inventory.fefo-picking`), and app profiles list the Silks each app publishes.
- An Open Library listing (topic `opensilk` + `.bizcity/open-agent.json` with `share.public = true`) is a public action and was not added.
- The token scoreboard projects opensilk-benchmarks. Its rows are `not-run` until receipts exist there.

## 3. Domain pages (SEO / GEO) and funnel, proposed

The campaign is the entry point. Each domain page sends readers back to the business repository, not to this list.

| Page (proposed, bizcity.vn or GitHub Pages) | Search intent (EN / VI) | Primary link | Evidence shown | Funnel event |
| --- | --- | --- | --- | --- |
| Own your customers | "open source CRM alternative", "phần mềm CRM mã nguồn mở" | [open-cake](https://github.com/hoanganh8389/open-cake) | identity case 4/4, 44 tests | domain page view → open-cake repo visit → star / clone (reach only) → submitted case (proof) |
| Own your sales | "open source POS Vietnam", "phần mềm bán hàng mã nguồn mở" | [open-kiot](https://github.com/hoanganh8389/open-kiot) | sale case 4/4, 53 tests; checkout screen planned | same |
| Own your numbers | "phần mềm kế toán mã nguồn mở", "open source accounting Vietnam" | [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | ledger cases: one fail, one pass; bank reconciliation 4/4 | same |

Funnel per domain: page view → repository visit → quick start run (opt-in case) → pilot → replacement. Only the last two count as outcomes. Stars and clones are reach, never evidence. No tracking pixels: counts come from GitHub traffic and opt-in cases.

## 4. Launch copy (v0.3 wording, pending the hero decision)

**English, short post**

> 10 minutes. Kill one SaaS. If you want.
> Start with 90% done. Aim for up to 90% fewer AI tokens. (Both are targets, not results yet.)
>
> Awesome Kill SaaS starts where small businesses pay every month: customers, sales and numbers. Own your customers with Open Cake, your sales with Open-Kiot, your numbers with Open-Kế toán, and your technology with OpenSilk.
>
> What we ran this week, on synthetic data, with every log published:
> - Open Cake: one customer across channels, 44 of its own tests on Postgres.
> - Open-Kiot: price, tax and a one-transaction sale, 53 tests.
> - Bank reconciliation skill: 4/4 checks.
> - Open-Kế toán: one ledger test fails under the app's database role. We recorded it and proposed a fix upstream (not filed yet).
>
> The token savings are not measured yet. The benchmark configs are ready, and the numbers will come from opensilk-benchmarks with at least 5 runs per arm.

**Tiếng Việt, bài ngắn**

> 10 phút. Bỏ một SaaS. Nếu bạn muốn.
> Bắt đầu với 90% đã làm sẵn. Hướng tới giảm tới 90% token AI. (Cả hai là mục tiêu, chưa phải kết quả.)
>
> Awesome Kill SaaS bắt đầu từ chỗ doanh nghiệp nhỏ trả tiền hằng tháng: khách hàng, bán hàng và số liệu. Làm chủ khách hàng với Open Cake, bán hàng với Open-Kiot, số liệu với Open-Kế toán, công nghệ với OpenSilk.
>
> Những gì đã chạy tuần này, trên dữ liệu giả, công khai toàn bộ log:
> - Open Cake: một khách xuyên các kênh, 44 test của chính nó trên Postgres.
> - Open-Kiot: giá, thuế và chốt đơn một giao dịch, 53 test.
> - Skill đối chiếu ngân hàng: đạt 4/4.
> - Open-Kế toán: một test sổ cái không đạt dưới vai CSDL của ứng dụng. Chúng tôi ghi lại và đề xuất sửa cho upstream (chưa gửi).
>
> Mức giảm token chưa được đo. Cấu hình benchmark đã sẵn; con số sẽ đến từ opensilk-benchmarks với ít nhất 5 lượt mỗi nhánh.

## 5. Distribution (approved 2026-12-15)

Done: 1 (repository public, `main` pushed), 2 (branch pushed, PR #63, `sync-metadata --apply` for description and topics), Open Library consent file `.bizcity/open-agent.json` with topic `opensilk`. Pending: PR merge, growth canon VI line and `campaign.published`, then regenerate the growth blocks here; the post itself.


1. Create `hoanganh8389/awesome-kill-saas` (public), push `main`.
2. Push the growth branch and open a PR. After merge: `npm run sync` (dry run), then `-- --apply`.
3. Decide the hero (patch 4), then regenerate the growth blocks here.
4. Post the launch copy. No paid promotion, no star requests in exchange for anything, no tracking.
