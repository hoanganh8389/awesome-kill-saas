# Connected journey: customer → order → stock / payment → accounting

Spec v0.3 asks for this journey to be tested link by link, with real and mocked links kept apart. This page records each link as read in code and tests at the pinned commits (2026-12-15) and what this repository actually ran. **No end-to-end run of the whole journey exists.** Each link was checked on its own, inside one app, on synthetic data.

| # | Link | From → to | Mechanism | Status upstream | Run here |
| --- | --- | --- | --- | --- | --- |
| 1 | Customer identified once | channel → Open Cake | Hub intake, `bizcity_contact@1`, `bizcity_touch@1` | **actual**: tested on Postgres | ✅ [case](../cases/case-20261215-crm-contacts-open-cake-cold/case.json): 44 tests, identity G1–G4, signed intake |
| 2 | Customer places an order | Open Cake → POS | `bizcity_order_flow@1`: POST order-requests with HMAC and Idempotency-Key | **mocked**: tested only against a fake shop. The route Cake calls is not in the open-pos snapshot. | not run |
| 3 | Price, tax and stock at the counter | Open-Kiot (inside one app) | catalog, price list, tax rate, sale confirm in one transaction | **actual**: tested on Postgres | ✅ [case](../cases/case-20261215-retail-checkout-open-kiot-cold/case.json): 53 tests |
| 4 | Payment settled | Open-Kiot (inside one app) | settlePayments; cash + QR + gift lines in the sale transaction | **actual** (API) | ✅ same case (G06) |
| 5 | Stock read for the customer | Open Cake → Open-Kế toán | `bizcity_stock_read@1` availability | **mocked**: fake Kế toán | not run |
| 6 | Sale posted to the books | Open-Kiot → Open-Kế toán | `bizcity_ledger_intake@1` via outbox | **planned**: the outbox row is written; the sender is ROADMAP P4 | not run |
| 6b | Sale posted to the books (other route) | Open POS → Open-Kế toán | bridge plus HMAC ledger mirror; Kế toán `modules/pos` | **actual** upstream, but PHP tests need a local WordPress site, and Open POS declares no license | not run (blocked) |
| 7 | Ledger accepts vouchers, append-only | Open-Kế toán (inside one app) | one intake, vouchers, posted lines immutable | **actual**, with one test failing under the app database role | ◐ [fail 3/4](../cases/case-20261215-ledger-vouchers-open-ketoan-run1/case.json), [pass 4/4 as owner](../cases/case-20261215-ledger-vouchers-open-ketoan-run2/case.json) |
| 8 | Bank matches books | bank statement → books | Awesome Kế toán bank-reconciliation skill | **actual** (skill on CSV) | ✅ [case](../cases/case-20261215-bank-reconciliation-skill-cold/case.json) |

## Reading this honestly

- Links 1, 3, 4, 7 and 8 work inside their own app, on synthetic data.
- The links **between** apps (2, 5, 6) are mocked or planned. Until one of them runs against the real other app, no page may say the journey is connected.
- The fastest real connection is 6 (Kiot → Kế toán). Both ends exist: the intake contract is shipped, and the outbox row is written. Only the sender is missing ([backlog G3](research/MARKET-ENTRY.md#4-upstream-gap-and-backlog-proposals)).
