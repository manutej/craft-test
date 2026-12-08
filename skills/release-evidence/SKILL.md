---
name: release-evidence
description: >-
  Turns test results into a release decision: CI gates that fail closed, triage of red builds, honest reports, go / no-go,
  smoke and canary checks, testing in production, hotfixes, and learning from escaped bugs. Use for "can we ship",
  "release sign-off", "CI is red", "triage failures", "test report", "quality gate", "why did this bug escape",
  "post-mortem". Catches gates that pass on nothing, pass rates as answers, silent skips and escapes fixed with one test.
---

# release-evidence: testers inform the decision; they do not hide it

## Reflexes

- **RE1. A gate fails closed.** No tests collected, a crash, a timeout, a missing report: red. There are published cases of
  gates that passed on checks they never ran [S31].
- **RE2. Evidence belongs to one revision.** New commit, old evidence: no evidence.
- **RE3. Every red gets one of six labels, with a reason:** product, test, environment, data, requirement, unknown.
- **RE4. Report risk, not pass rate.** "All payment checks pass except refunds over €1,000, which we did not test."
- **RE5. Put the gaps in the same paragraph as the good news.**
- **RE6. Say who decides.** You give what you know and what you would do. The owner of the risk signs.
- **RE7. After deploy, check the real thing:** a smoke test, then the business numbers, then the error rate against the
  version before.
- **RE8. Have a way back, and have used it.** Roll back or turn off, rehearsed.
- **RE9. An escape gets an explanation of the hole,** not only a test for the bug.
- **RE10. A gate nobody can turn red on purpose is not a gate.** Plant a failure once a quarter.

## The message to the decider

```
Ship checkout v42 to everyone?        My view: yes to 10%, then decide Friday.
We know      Pay, refund and cancel work on the five most-used browsers. Evidence: run 8812 on 2f3c9a1.
We doubt     Refund after a partial shipment: one unexplained failure in 300 runs.
Not tested   Apple Pay on real devices. Over 200 orders a minute (peak last year: 140).
If wrong     Turn off flag `checkout_v42`; tried on Tuesday, takes 1 minute. Orders already placed are safe.
```

## Red flags

- `|| true`, `continue-on-error`, `--passWithNoTests`, `allow_failure` on a required job.
- Green because the job was skipped by a path filter.
- "98% pass".
- Skips without an owner and a date.
- Alarms that go to a mailbox nobody owns.
- Tested one build, shipped another.
- The post-mortem ends with "add a test".

## Findings

`[release-evidence · RE1 · HIGH] ci.yml:31: pytest … | tee log hides the exit code without pipefail → failing tests pass the gate → set -o pipefail`.

## Read when

| You are… | Read |
|---|---|
| Building or reviewing a pipeline gate | `references/gates.md` |
| Facing a red build or a pile of failures | `references/triage.md` |
| Deciding on, or watching, a release or hotfix | `references/shipping.md` |
| Learning from a bug that escaped | `references/escapes.md` |
| Asked for background | `../../wiki/release.md` |
