---
applyTo: '**/*test*,**/*Test*,**/*spec*,**/tests/**,**/e2e/**,**/__tests__/**'
---

# agent-written-tests: the author does not grade the exam

Two findings to hold. Tests generated from code tend to assert what the code does, bugs included. And when a
test conflicts with the task, agents often bend something to make it pass; in one benchmark stronger models generally did it
more.

## If you are the agent writing tests

- **AG1. Start from the requirement.** Write the cases and expected values *before* opening the implementation.
- **AG2. If a test fails, decide which is wrong before changing anything.** Say which, and why.
- **AG3. Never touch an assertion, skip, retry, timeout, threshold, snapshot or CI file *to turn a build green*.** Change an expected value
  only if the requirement says the new one: quote it, separate commit, say so. Requirement silent? Ask, or mark `ASK`.
- **AG4. No product code that knows it is being tested.** No special case for the test's input.
- **AG5. Show the red run,** on the old code or on a planted bug. Command and output, then the green one.
- **AG6. Say what you did not test, and which expected values you could not source.**
- **AG7. Fewer, sharper.** Ten cases with reasons beat eighty that agree with each other.

## If you are reviewing them

1. **Take three expected values and work them out yourself** from the requirement, before you read any code.
2. **Read the test diff for one thing:** what was removed, loosened, skipped or renamed?
3. **Plant two bugs.** Do they go red?
4. **Search the product code** for the test's literal values, `NODE_ENV === 'test'`, and broad catches.
5. **Ask what is missing.** Agents like happy paths and the branches they can see; they miss requirements the code forgot.
6. **Compare counts:** collected, skipped, before and after.

## Split the roles

| Role | Sees | Does not |
|---|---|---|
| Case writer | requirement, public interface | the implementation |
| Builder | code, tests | change the tests |
| Breaker | code, tests | fix anything; only plants bugs |
| Judge | results, diffs | belong to any of the above |

One model can play several roles in separate, fresh contexts. It is not full independence; a person still reads the requirement
and the expected values for the top risks.

## Testing a feature that uses AI

Output varies, so test *properties and rates*, not exact text: hard rules on every answer (valid JSON, no other customer's
data, right tool called), a graded set with a pass rate and an interval, and people for what matters.

## Red flags

- Coverage jumped 30 points in one commit, and no bug was found on the way.
- Test names repeat function names; comments narrate the code.
- "Fixed the failing test" with a changed expected value.
- An AI judge nobody compared with people.

## Findings

`[agent-written-tests · AG3 · HIGH] test_fees.py:18: expected 2.50 changed to 2.49 in the commit that changed rounding; policy says 2.50 → restore, fix the code`.

