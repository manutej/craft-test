# Suite health check

**Read when** the question is about a whole suite or a team's testing, not one change. Takes about half a day.

## Measure before you judge

| Measure | How | Worry when |
|---|---|---|
| Time from push to verdict | CI history, 50th and 95th percentile | people stop waiting for it |
| Red builds nobody's change caused | reds that went green on re-run with the same revision | more than about 1 in 20 |
| Collected, run, skipped | runner output now and three months ago | skips grow; collected drops without a reason |
| Bugs found by users and not by tests | last 20 bugs; which step of the process missed each one? | most fall through one step |
| Which checks ever fail | CI history for 90 days | large groups that never failed and guard nothing important |
| Can it catch anything? | plant ten plausible bugs in the riskiest module; count reds | under 7 of 10 |
| Change cost | tests touched per ordinary refactor | refactoring breaks dozens |

The thresholds are starting points from practice, not research. Use your own trend.

## Read the pattern

| You see | Usually means | Start with |
|---|---|---|
| Green suite, unhappy users | wrong risks, or copied oracles | `risk-first-strategy`, `oracle-discipline` |
| Many reds, few bugs | nondeterminism, or tests tied to structure | `determinism`, `right-level` |
| High coverage, planted bugs survive | weak assertions | `suite-strength` |
| Slow, mostly end to end | no seam checks, so everything goes through the top | `operadic-testing` |
| Both sides green, integration breaks | stand-ins nobody verifies | `operadic-testing`, `service-testing` |
| Nobody trusts or owns it | no triage, reds ignored | `release-evidence` |

## Report

One page: the measurements, the one pattern that explains most of the pain, three changes in order, and what to
**stop** doing. A health check that only adds work will be ignored.

**Deeper:** `../../../wiki/adequacy.md`, `../../../wiki/determinism.md`.
