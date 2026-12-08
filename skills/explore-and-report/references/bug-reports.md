# Bug reports that get fixed

**Read when** you write or review one. The reader is busy, was not there, and may prefer not to believe you.

```
Title    Customer is charged for an item removed in another tab during payment

Impact   Wrong charge and a refund by hand. Anyone with two tabs. Seen 4 of 5 times with 400 ms delay, 0 of 10 without.
Where    build 2f3c9a1, staging, Chrome 2 tabs; same in Firefox. Last release (a81d0c2): does not happen.

Steps    1. Cart: mug €12, tea €8. Open /cart in tabs A and B.
         2. A: press Pay.   3. Within 1 s, B: remove mug.
Result   Charged €20. Order lists tea only.
Expected Charge equals the order (policy 3.1). Either refuse the removal or charge €8.

Evidence request ids, trace, 20-second video
Guess    The total is read before the cart is locked. Not confirmed.
```

## Title formula

*Who or what* + *goes wrong how* + *when*. Someone reading only titles should be able to rank them.

## Severity is about harm, priority about order

You describe the harm, with facts: how many, how often, can it be undone, is there a way round it. The product owner sets
the order. If you disagree, bring new facts, not a louder adjective.

## Before you press send

1. Reproduced from a clean start? If not, say how often and what you tried.
2. Newest build? Already reported?
3. Smallest steps? Worst consequence, not the first one you saw?
4. One problem for each report?
5. No passwords, tokens or personal data in the evidence?

## When it comes back

| Answer | Do |
|---|---|
| Cannot reproduce | pair for ten minutes; compare build, data, flags, account |
| Works as designed | ask which promise it follows; show the user's view once |
| Will not fix | fine, if a named person decided it with the impact in view; add to known issues |
| Fixed | check the steps, the neighbours and the *class* of bug; keep a check |

**Deeper:** `investigating.md`, `../../../wiki/exploration.md`.
