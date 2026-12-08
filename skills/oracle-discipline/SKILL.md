---
name: oracle-discipline
description: >-
  Makes sure "expected" means correct and not "what the code did when I ran it". Use when writing or reviewing
  assertions, snapshots, golden files or baselines; when nobody knows the right answer; when a test and a requirement
  disagree; when generating tests from existing code. Catches expected values pasted from output, tests that repeat the
  formula, rubber-stamped snapshots, weak assertions and silent choices between two readings of a requirement.
---

# oracle-discipline: where did the expected value come from?

An **oracle** is whatever lets you say "that is wrong". A test is worth exactly as much as its oracle.

## The one question

For every expected value ask: **who or what, outside this code, says so?** If the answer is "I ran it", the test records
behaviour. It does not check it. When researchers injected faults into 145 pull requests and had a small model write tests from the
faulty code, 8–17% of the tests enforced the fault and 2–5% revealed it [S05].

## Reflexes

- **OR1. Write the expected value before running the code.** On paper, from the requirement, by hand.
- **OR2. Never compute it the way the code does.** Use a worked number, another method, or a relation.
- **OR3. Name the source when it is not obvious:** `# policy 4.2: refunds round in the customer's favour`.
- **OR4. Assert the thing that matters,** precisely. Not "status is 200", but the amount, the owner, the row that must not exist.
- **OR5. Assert what must *not* happen** when that is the risk: no second charge, no email, no other customer's data.
- **OR6. A snapshot detects change, not correctness.** It needs a small scope, a readable diff and a person who read it.
- **OR7. If two readings are reasonable, ask.** Do not choose the one that passes. Nobody there? Mark it `ASK` with both readings, assert
  neither, finish the rest.
- **OR8. No answer available? Use a relation, a reference or a person** (catalogue). "Can't test it" is rarely true.
- **OR9. Every oracle misses something.** Say what.

## Weak to strong

| Assertion | Still passes when |
|---|---|
| no exception | everything is wrong, politely |
| not null / status 200 | the content is garbage |
| contains "total" | the total is wrong |
| equals a value copied from the output | today's bug is tomorrow's requirement |
| equals a value worked out from the rule | the rule itself is wrong |
| that, plus a rule that holds for all inputs | much less |

## Red flags

- Expected values with suspicious precision: `903.9999999`.
- `expected = price * qty * (1 - rate)` beside code that says the same.
- A commit that updates 40 snapshots with the message "update snapshots".
- Tests generated from the implementation with no requirement in sight.
- A tolerance widened until it passes.
- The AI model under test is also the judge.

## Findings

`[oracle-discipline · OR1 · HIGH] test_tax.py:31: expects 19.04; by the stated rule it is 19.05 → the test locks in the rounding bug → fix the code, then the value`.

## Read when

| You are… | Read |
|---|---|
| Unsure what correct is, or have no expected value | `references/oracle-catalogue.md` |
| Using snapshots, golden files or visual baselines | `references/approved-outputs.md` |
| Looking for the research | `../../wiki/oracles.md` |
