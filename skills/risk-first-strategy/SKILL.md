---
name: risk-first-strategy
description: >-
  Decides what to test, how much, in what order, and when to stop, starting from what could go wrong and who it hurts.
  Use for "test strategy", "what should we test first", "we only have a day", "what can we skip",
  regression scope for a change, refining a story before it is built, or asking for testability. Catches tests that
  follow the file tree, effort spread evenly, "everything is high risk", and silence about what was skipped.
---

# risk-first-strategy: spend effort where failure hurts

You cannot test everything. A strategy says what you will look at, what you will not, and why that is acceptable.

## Reflexes

- **RS1. Name failures, not features.** "Customer charged twice" can be tested. "Payments" cannot.
- **RS2. Say who is hurt and how.** If nobody is, it is not a risk.
- **RS3. Force an order.** Harm × likelihood. No ties in the top five.
- **RS4. Likelihood comes from evidence:** what changed, what is complicated, what broke before, what nobody understands,
  what depends on someone else.
- **RS5. Look at the change and around it.** What else calls this? Reads this data? Runs at the same time? Runs the old
  version during the deploy?
- **RS6. Error paths are first-class risks.** In one study of five distributed systems, 92% of catastrophic failures
  came from wrong handling of errors that had been signalled [S13].
- **RS7. Write the "not testing" list,** with a reason and a name who accepts it.
- **RS8. Set the stop rule before you start.** "When each of the top five has one check seen red, and two sessions find
  nothing new."
- **RS9. Ask early for what you cannot see or control.** A clock, a seed, an id in the log, a way to force the error.

## Five-minute version

1. What is the worst headline?
2. What changed, and what touches it?
3. What happens when the thing it depends on is slow, wrong or gone?
4. What has gone wrong here before?
5. What will we knowingly not check?

## Red flags

- One test file for each source file and no list of risks.
- The plan describes tools and environments, not failures.
- Every risk is "high".
- The regression scope is "run everything" or "just the changed file".
- No one can say what was skipped.

## Findings

`[risk-first-strategy · RS6 · HIGH] refund flow: nothing covers the provider timing out after it took the money → double refund`.

## Read when

| You are… | Read |
|---|---|
| Building a risk list and it feels thin | `references/risk-prompts.md` |
| Refining a story, reviewing a design or diff | `references/before-code.md` |
| Unable to control or see what you must test | `references/testability.md` |
| Choosing what to rerun for a change | `references/regression-scope.md` |
| Asked why, or for the evidence | `../../wiki/strategy.md` |
