---
name: determinism
description: >-
  Makes tests give the same answer every time, and treats intermittent failures as evidence to explain. Covers flaky
  tests, async waits, order dependence, test data, isolation, environments, time and randomness, quarantine. Use for
  "flaky test", "fails only in CI", "passes locally", "works when I re-run it", "test data", "test environment is
  broken". Catches retries as a fix, sleeps, shared accounts and product races dismissed as flakiness.
---

# determinism: an intermittent failure is telling you something

At Google in 2016 about 84% of pass-to-fail transitions involved a flaky test [S02]. Once people learn that red means
"re-run", real failures go through the same door.

## Reflexes

- **DT1. The retry policy.** Top-risk checks: no retry. Others: one automatic retry may unblock a merge **if** the first failure is recorded,
  shown as flaky and owned. It is never reported as a plain pass. Re-running to *learn* is always fine.
- **DT2. Assume it is the product until shown otherwise.** A race in a test is often a race for users.
- **DT3. Control the five inputs you did not write down:** time, randomness, order, shared state, outside systems.
- **DT4. Wait for a condition with a limit.** Async waiting is the most common cause in the classic study, about 45% [S03].
  Causes differ between kinds of project [S30], so count your own.
- **DT5. Each test makes its own data** with unique ids, and does not depend on clean-up having worked.
- **DT6. Run in random order and in parallel,** so that coupling shows on the day it is added. Inherited suite: nightly first, gate when clean.
  Single-seat resources and timing runs: a serial group.
- **DT7. Reproduce before you fix.** 50 to 100 runs; note the rate. After the fix, enough runs to believe it.
- **DT8. Quarantine has an owner, a ticket and an expiry date,** and the report says what is no longer checked.
- **DT9. Keep the failure's evidence:** seed, order, log, trace, machine, time.

## Is it fixed? The sum

If it failed in 1 of 20 runs (5%), then 20 clean runs still happen 36% of the time by luck. You need about **60** clean runs
for 95% confidence. Rule of thumb: **3 ÷ failure rate**.

## Find it by symptom

| Symptom | Look for |
|---|---|
| Fails only in the full run | order, shared state |
| Fails only alone | it needs something an earlier test left behind |
| Fails only in CI | slower machine, fewer cores, time zone, locale, missing font, parallelism |
| Fails around midnight, month end or a clock change | time |
| Fails about once in N | race, random data, hash order |
| Fails more when busy | timeouts, waiting by duration |
| Started on one date | a change: bisect with repeated runs |

## Red flags

- `retries: 3` in the config and no report of what needed them.
- `sleep`, or a sleep made longer "to fix it".
- `test_user_1` in more than one test.
- "Known flaky, ignore."
- Clean-up in the test body, after the assertion.

## Findings

`[determinism · DT2 · HIGH] "flaky" test_transfer fails 1 in 30: two requests read the balance before either writes → product race, not a test problem`.

## Read when

| You are… | Read |
|---|---|
| Hunting one flake | `references/flake-hunt.md` |
| Fixing data, accounts or environments | `references/test-data-and-environments.md` |
| Asked for evidence | `../../wiki/determinism.md` |
