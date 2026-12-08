# Determinism: what is known

| Claim | Confidence | Source |
|---|---|---|
| At Google in 2016, about 1.5% of test runs were flaky and about 84% of pass-to-fail transitions involved a flaky test | high for that company and time | [S02] |
| Leading causes in 201 fixes from open-source projects: async wait 45%, concurrency 20%, order dependency 12% | medium (figures read in a later paper) | [S03] |
| Causes differ between kinds of project and test | medium | [S30] |

Two small sums explain why it matters.

- 1,000 tests that each fail wrongly once in 1,000 runs: 63% of full runs are red for no reason (1 − 0.999¹⁰⁰⁰).
- A 5% flake passes 20 times in a row 36% of the time (0.95²⁰). Twenty green runs do not show it is fixed.

## Where people disagree

1. **Retries.** They keep people moving and hide product races. Our compromise is DT1 in `skills/determinism/SKILL.md`.
2. **Quarantine.** Necessary at scale, and a graveyard without expiry dates.
3. **Accept flakiness and use statistics.** Very large companies model each test's reliability. Below that size, fixing is cheaper.

## Unknown

What share of "flaky tests" are product bugs. The common belief is that teams underestimate it; we found no figure.

## Use it

`skills/determinism/SKILL.md`
