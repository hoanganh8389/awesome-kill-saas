# From a first demo to a real replacement

A demo proves a first working workflow on synthetic data. A replacement means the business now runs that workflow somewhere else and has stopped paying for the old one. These are different claims and are recorded differently (`kind: demo` vs `kind: replacement`).

## Before cancelling anything

1. **Rights.** Export through the vendor's supported, lawful mechanism. Check the terms, and check your data-protection obligations for personal data.
2. **Inventory.** Records, attachments, IDs, users and roles, integrations, automations, reports that people rely on.
3. **Copy, not production.** Run the import on a copy. Keep the export encrypted and backed up.
4. **Reconcile.** Counts, totals, balances and references must match. For money, an accountant reconciles. Ledger effects go only through the accounting system's own intake (for OpenSilk apps, the Open-Kế toán ledger intake); never write ledger rows directly.
5. **Security.** Roles, tenant boundaries, credentials, backups, and a **tested restore**.
6. **Parallel run.** Use both for a defined period and compare outputs.
7. **Rollback plan.** Written down: how you return to the SaaS, and until when that is possible.
8. **Sign-off.** The owner accepts the migration. Only then downgrade or cancel.

No step here is automated by this repository. An agent may help, but every deletion, publication, share, payment, cancellation and write to a live system needs the owner's explicit approval.

## Recording a replacement (optional)

A `replacement` case needs `proof` (`cancellation-receipt`, `downgrade-receipt` or a labelled `attestation`), `migration_accepted`, `rollback_plan` and `backup_restore_tested` all true. Keep receipts private. The case only says which kind of proof exists and who reproduced it. Cost fields are optional; when present they need a currency and a period, and say whether they are measured or estimated. One-time migration cost is recorded separately from recurring cost.
