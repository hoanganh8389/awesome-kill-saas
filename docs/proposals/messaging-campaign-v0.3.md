# Proposal: campaign messaging (spec v0.3), as text for opensilk-growth

Status: **decided by the owner on 2026-12-15.** Hero EN "KILL SAAS NOW. / 10 minutes. 90% done. / If you want."; VI "Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn."; "Aim for up to 90% fewer AI tokens." kept. Applied here in `catalog/campaign.json`, with the target note under the hero. The growth canon VI line ("BỎ SAAS NGAY. / 10 phút. 90% đã xong. / Nếu bạn muốn.") differs from the owner's VI line and needs updating in opensilk-growth.

Original proposal follows. This repository does not edit opensilk-growth `brand/messaging.json` or `automation/`. A separate session owns that file.

## The conflict to resolve

| | Spec v0.3 (given to this session) | Growth main `d2d7098` (KILL SAAS NOW, merged 2026-12-15) |
| --- | --- | --- |
| Hero | "10 minutes. Kill one SaaS. If you want." / "Start with 90% done. Aim for up to 90% fewer AI tokens." / "Kill the subscription. Own your business." | "KILL SAAS NOW." / "10 minutes. 90% done." / "If you want." (VI: "BỎ SAAS NGAY." / "10 phút. 90% đã xong." / "Nếu bạn muốn.") |
| Qualifier beside 90% | Required: "90% is a design and benchmark target, not a measured result" | Removed beside the hero; the footer still shows "Start with 90% done. Aim for up to 90% fewer AI tokens." without the word target |
| Ownership promises | Four promises with direct links | Same four promises with direct links (identical) |

If the README took the growth `campaign` block today, `tests/claims.test.mjs` here would fail: "90% done" would have no target qualifier within three lines. The growth audit, for its part, reports this README as missing the `campaign` block (score 47/100, all errors from that and the footer).

## Proposed wording, if the owner keeps the KILL SAAS NOW hero

Keep the owner's lines exactly, and add the smallest qualifier the claims policy needs, **under** the hero rather than in it:

> **KILL SAAS NOW.**
> **10 minutes. 90% done.**
> **If you want.**
>
> <sub>90% done is a design target for reusable groundwork; ten minutes is a challenge target for one scoped workflow. Neither is a measured result yet.</sub>

VI:

> <sub>90% đã xong là mục tiêu thiết kế cho phần nền dùng lại được; 10 phút là mục tiêu thử thách cho một quy trình có phạm vi. Chưa con số nào là kết quả đo.</sub>

The swap here is one file: `catalog/campaign.json` (hero lines, image, alt, qualifier). The README hero is generated from it.

## Hierarchy kept apart

The campaign line is not OpenSilk's canonical claim stack: category → Agent Less → Three Less → Open Neuralese (draft) → Dual Trust → Business Silks → public evidence → Zero Friction. The `opensilk:value` block here keeps that stack unchanged.
