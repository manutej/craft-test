# Asking for testability

**Read when** you are in refinement, or a risk is real but you cannot find a way to check it.

A thing is testable when you can **put it in the state you want**, **see what it did**, and **say whether that was right**.

| Missing | Ask the developer for |
|---|---|
| Control of time | a clock passed in, or a setting for "now" |
| Control of chance | a seed |
| Control of failure | a switch, proxy or fake that returns timeout, 500, garbage or a duplicate |
| Control of state | an API or builder to create "customer with expired card" in one call |
| Sight of the decision | a log line or event with the reason, not only the result |
| Sight across services | one correlation id from click to database |
| Sight of "done" | a status to poll, not a guess in seconds |
| A handle in the UI | correct roles and labels; this also helps people who use assistive technology |
| Isolation | a tenant, schema or prefix for each test |
| A definition of right | see `craft-test:oracle-discipline` |

## Questions for refinement

Ask them before the estimate, in this order. Each answer becomes a requirement, a risk or a testability request.

1. How will we know this works, one week after release?
2. What should happen when it does *not* work? What does the user see?
3. What must never happen?
4. Give me one real example, with numbers.
5. Who else uses this data or this screen?
6. How do we turn it off?

Question 4 finds the most. Two people who agreed on the sentence often disagree on the example.

## Selling it

Do not say "for testability". Say: *"If a payment times out in production, how will we find out what happened? I need
the same thing to test it."*

**Deeper:** `../../../wiki/strategy.md`.
