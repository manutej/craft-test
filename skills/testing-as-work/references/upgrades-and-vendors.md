# Upgrades, vendors and bought software

**Read when** something you did not write changes: a framework, a database, a cloud service, an ERP, a supplier's delivery.

## Any upgrade

1. **Read the release notes as a list of changes.** Mark what you use. Removed defaults and changed defaults hurt most.
2. **Record before, compare after:** outputs of key functions, query plans, response times, bundle size, log warnings.
3. **Old data with the new version. New data with the old version,** if you might go back.
4. **One step at a time.** Two upgrades together make every failure ambiguous.
5. **Upgrade paths, not only the newest jump:** from each version customers still run.
6. **Full suite, one exploratory session, then a staged rollout.**

## A service you depend on

They can change on a Tuesday without telling you. So: a small check against their sandbox on a schedule, with an alarm; the
shape **and meaning** of their answers; their error and limit behaviour; a way to switch them off. Keep one journey through the
real sandbox for each integration that earns money.

## Bought software (ERP, CRM, SaaS)

| Test | Leave |
|---|---|
| your configuration and workflows | the vendor's standard functions |
| your extensions and reports | |
| integrations, both directions | |
| roles and who sees what | |
| migrated data, reconciled | |

1. Keep a pack of your ten most important business processes. Run it in the vendor's preview before each forced update.
2. No API, no containers, few accounts? Then lease accounts: one test at a time, reset on checkout.
3. In the contract: acceptance criteria, sandbox access, test evidence, time to fix by severity, notice of changes.

## Delivered by a supplier

Ask for their tests and their last results, then run a sample yourself and plant two bugs. Accept by agreed examples, not by demo.
Before replacing a system, check that you can get your data **out**.

**Deeper:** `acceptance.md`, `../../service-testing/references/data-and-migrations.md`, `../../../wiki/work.md`.
