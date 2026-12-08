# What we got wrong, and what changed

Newest first. All from 8 December 2026, version 0.1.

## Assumptions that did not survive

| We assumed | What we found | What changed |
|---|---|---|
| Testing is about the product | All outside syllabuses treat estimating, roles, acceptance, traceability, metrics and reviews as core. We had none of it. The interview found the same gap from another side. | new skill `testing-as-work`; `before-code` |
| "In 145 real pull requests, 8–17% of AI tests enforce a bug" | We had read an excerpt. The faults were **injected**, the tests written from the faulty code, by one small model. | corrected everywhere; confidence lowered |
| The plugin makes reviewers find more | It did not, in our trial: 15.5 of 16 planted defects without it, 15.75 with it. | no such claim is made; [the trial](../evals/README.md) |
| Outages are mostly code bugs | About 15% in one study of 597 cloud outages; mixes differ by company. | deployment, vendors and alarms got their own place on the map |
| Each serious failure has several lines of defence | Nine had one. | second lines added where they exist (simulation, reconciliation, version checks); one, *restore*, has no second line, and the map says so |
| Operad laws give five test relations | Two follow from the structure, one under a condition, one needs an extra hypothesis, two are ordinary metamorphic relations. | `skills/operadic-testing/references/theory.md` says which |
| "A whole that fails while parts pass has an undrawn wire" | It may also be glue code, an untried case, or promises that do not add up. | reworded, in the tool as well |

## The attack on the skills (35 findings)

A separate agent, told to be a hostile principal test engineer. All 35 were accepted. The ones that would have done harm:

1. "Use *their* account, or copy it", when a bug cannot be reproduced. Now: rebuild the shape of their data on a test account.
2. "Roll back first", with no thought for a migration that has already run.
3. "Never failed: delete", which would remove the quiet check that guards something terrible.
4. A race test that hangs on correct code.
5. Test ids in Android's `content-desc`, which the screen reader speaks.
6. "One breach fails, budget zero" for AI features, read as proof of zero. No breach in 200 runs still allows about 1.5%.
7. Restoring a backup without switching off its mail and payments first.
8. Three different retry policies, two meanings of H7, and three reading orders for a review. Now one of each.
9. `/test-review` reviewed nothing when the work was already committed.
10. The "always-on" rules were never loaded. Now a session hook does it.

## The attack on operadic-testing (30 findings)

A separate agent, told to break the tool and distrust the mathematics. All 30 were accepted in substance.

1. `locate` could print "every obligation has a passing check" with a **failing** check in the results, in three different ways.
2. `check` never compared the outside of a box with its inside: the one check that really comes from composition.
3. Two rows of the backend example worked only because a listed case was left out.
4. The tests caught 3 of 33 planted bugs. Now 35 of 35 (`tests/mutate.mjs`).
5. The UI helpers missed shared text boxes, clipped parts and moved buttons, and leaked from one run into the next.
6. The comparison with "units" and "one e2e" was unfair. It now says that those two together already detect most of the faults.

## Open

1. A human senior test engineer has not reviewed this.
2. The sight lines in `domain.json` were checked by the laws, not yet argued line by line by a second reviewer.
3. Pages cite some sources from general knowledge (`recalled` in SOURCES.md).
4. Whether the plugin helps people **plan** or **write** tests better has not been measured.
