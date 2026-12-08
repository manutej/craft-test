---
name: suite-strength
description: >-
  Checks whether tests can catch anything: seen-red proof, mutation testing, planted bugs, assertion quality, coverage
  read correctly, test smells, and pruning. Use for "are these tests any good", "increase coverage", "coverage target",
  "mutation testing", "can we delete these tests", or when a suite is green and bugs still escape.
  Catches tests that cannot fail, assertion-free tests, swallowed failures and coverage used as a goal.
---

# suite-strength: who tests the tests?

A green suite says either "the code is right" or "the tests are weak". They look the same until you break something.

## Reflexes

- **SS1. See it red for the right reason.** Old code, or a planted bug. Read the message: is *that* the failure you meant?
- **SS2. Break the line the test is named after.** Change `<` to `<=`, delete the call, return early. Still green? The
  test is decoration.
- **SS3. Coverage finds what is untested. It never shows what is tested.** Use it to read the gaps, not as a target.
  Its link with fault detection is weak to moderate in one large study, and the reading is disputed [S08][S29].
- **SS4. Use mutation testing on what matters and what changed,** not on everything. Mutant detection tracks real fault
  detection [S10][S11].
- **SS5. A check must be able to reach its assertion.** Look for early returns, un-awaited promises, empty loops, `try`
  around the assert, conditions inside tests.
- **SS6. The failure message should name the problem** to someone who did not write the test.
- **SS7. Count what was collected.** Zero tests, renamed files, wrong markers and `.only` all give green.
- **SS8. Delete a check when it serves no listed risk, or lower checks catch every fault only it would catch.** "It never failed" is not a
  reason: it may guard something quiet and terrible.

## Ways a test cannot fail

| Pattern | Example |
|---|---|
| No assertion, or only "not null" | `render(<Cart/>)` |
| Assertion never reached | `for (const r of results) expect(r.ok)…` with no results |
| Not awaited | `expect(page.getByText('Paid')).toBeVisible()` without `await` |
| Caught | `try { assert … } catch { }` |
| Always true | `assert (x, "message")` in Python: a non-empty tuple |
| Same source on both sides | `expect(total(cart)).toBe(total(cart))` |
| Mock answers itself | stub returns 5; assert 5 |
| Wrong exception | `pytest.raises(Exception)` also catches the typo |
| Never run | skipped, filtered, not matched by the runner's pattern |

## Red flags

- A coverage number in a goal or a contract.
- Tests named `test_1`, `test_works`, `should_return_correct_value`.
- One change breaks forty tests; or a real bug breaks none.
- Everything asserted in one giant test.

## Findings

`[suite-strength · SS5 · HIGH] cart.spec.ts:22: assertion inside forEach over an empty list → passes with any code → assert the length first`.

## Read when

| You are… | Read |
|---|---|
| Proving a suite works, or running mutation testing | `references/planting-bugs.md` |
| Reviewing test code for quality | `references/test-smells.md` |
| Writing in Python, Java or TypeScript | `../../references/lang/{python,java,typescript}.md` |
| Arguing about coverage | `../../wiki/adequacy.md` |
