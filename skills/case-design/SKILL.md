---
name: case-design
description: >-
  Picks test inputs on purpose: equivalence classes, boundaries, decision tables, state transitions, pairwise and
  t-way combinations, sequences, properties and fuzzing. Use for "what cases should I test", "write test cases",
  "edge cases", "too many combinations", rules with many conditions, workflows with states, parsers, calculations.
  Catches happy-path-only suites, ten cases from one class, missing boundaries and random piles of examples.
---

# case-design: choose few cases that differ in what they can reveal

Two cases that would fail for the same reasons are one case. Choose the technique from the **shape** of the problem.

## Pick by shape

| The behaviour looks like… | Use | You get |
|---|---|---|
| ranges and limits | classes and boundaries | one value inside each class; values at and beside each edge |
| if this and that, then… | decision table | one case for each rule, plus the combinations nobody specified |
| it depends what happened before | state model | every transition, plus every event in a state where it is not allowed |
| many independent options | pairwise, or 3-way where it matters | a small set that covers every pair |
| a rule true for all inputs | property | generated inputs, shrunk to the smallest failure |
| two ways to get the same answer | metamorphic or differential | checks that need no expected value |
| it reads outside input | fuzzing plus a valid-input grammar | crashes, hangs, 500s |
| people use it in odd orders | scenarios, random walks | lost state, dead ends |

## Reflexes

- **CD1. Write the classes first, then one value for each.** Ten values from one class is one test run ten times.
- **CD2. At every boundary test on it, just below, just above.** Include the boundary of "none" and "one".
- **CD3. One invalid thing at a time,** or the first error hides the second. Then one case with several, if all must be reported.
- **CD4. Test what is not allowed.** Cancel a shipped order. Pay twice. Go back.
- **CD5. An impossible-looking combination gets a question, not a skip.**
- **CD6. Choose values that expose mistakes.** Not `2 × 2 = 4`: it also passes for plus. Use 3, 7, distinct amounts,
  and data where swapped fields would show.
- **CD7. Name the case by its reason:** `refuses_when_one_cent_over_limit`, not `test_limit_3`.
- **CD8. Stop when a new case would fail for no new reason.**

## Red flags

- Every example is a round number, a short ASCII name and a list of three.
- Parametrised tables with twenty rows and no word about why each row exists.
- Boundaries tested on the wrong side only: 99 and 50 for "under 100".
- A property test whose generator never makes the interesting case.
- Invalid input tested only at the UI.

## Findings

`[case-design · CD2 · HIGH] test_discount.py:14: tests 50 and 200 for "100.00 or more"; `>` instead of `>=` would pass → add 99.99, 100.00, 100.01`.

## Read when

| You are… | Read |
|---|---|
| Applying a technique for real | `references/techniques.md` |
| Writing properties or metamorphic checks | `references/properties.md` |
| Needing nasty values fast | `references/nasty-values.md` |
| Asked for the evidence (why pairwise is not enough) | `../../wiki/design.md` |
