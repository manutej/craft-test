# Triage

**Read when** something is red, or there are more failures than time.

## One failure, five minutes

1. Read the message and the first error in the log, not the last.
2. Did this test fail on the commit before? On main? Did only one machine fail?
3. What changed: code, data, dependency, environment, date?
4. Label it: **product, test, environment, data, requirement, unknown**. Write the evidence in one line.
5. Who moves next? Set a name.

| Label | You need to have seen |
|---|---|
| product | the wrong behaviour by hand or in a trace |
| test | the product doing the right thing in the same situation |
| environment | a failed health check or a log from outside the product |
| data | the row that was not as assumed |
| requirement | two readings, and one example that tells them apart |
| unknown | none of these yet. It stays open. |

## Fifty failures

1. Group by first error, not by test name. Fifty failures are usually two or three causes.
2. Fix or revert the group that blocks most people. If main is broken, **revert first, understand second**, unless a migration has already run
   or new-format data exists (see `shipping.md`).
3. Rerun; what is left is the real list.

## Keep main green

A red main has one owner within minutes. If the fix is not obvious in 15 minutes, revert. Do not merge on top "because it was
red anyway": that is how the second bug gets in.

## Each week, 20 minutes

Which tests failed most without a product cause? Which quarantines expire? Which label grows? One improvement, with a name.

**Deeper:** `../../determinism/references/flake-hunt.md`, `../../../wiki/release.md`.
