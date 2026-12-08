# What does not add up from the parts

**Read when** someone wants to delete end-to-end tests because "every contract passes", or when filling `doesNotCompose`.

| Property of the whole | Why the parts cannot show it | Check the whole needs |
|---|---|---|
| **Tail latency** | One request that fans out to 100 calls meets a 1-in-100 slow call about 63% of the time (1 − 0.99¹⁰⁰). Percentiles do not add. | Load test at a fixed arrival rate, through the real fan-out |
| **Atomicity** | Each step is correct; the half-finished state belongs to none of them. | Fail each step in turn, and lose each reply |
| **Deadlock, livelock, retry storms** | Needs two or more parties waiting on or chasing each other. | Concurrency and fault-injection runs on the group |
| **Information leaks** | Two parts that each leak nothing can leak when joined [S51]. Permission checked in A, data read in B. | Try to read tenant B's data as tenant A, through every route |
| **Consistency** | Each store is right; the two disagree for a while. | Read-your-writes and reconciliation checks over time |
| **Capacity** | Each service fits its pool; together they exhaust the database. | Soak test with production-like limits |
| **Layout, stacking, focus, reading order** | The browser shares one document. | Real browser, real page, keyboard only |
| **Ease of use** | Every screen is fine; the journey has nine of them. | Watch a person do it |
| **Configuration and wiring** | It only exists when deployed. | Smoke test after each deploy |
| **The requirement itself** | Every part can agree on the wrong thing. | Someone who knows the domain looks at the result |

## What does compose, and the fine print

*If every part meets its contract, the whole meets the combined contract* is a theorem only under conditions [S15][S16]:

1. Each contract says what happens for **every** input its neighbours can send.
2. Parts interact **only** through the drawn wires.
3. The combined contracts really do imply what the whole promises. Somebody has to check this by thinking.
4. The checks are evidence for the contracts. Tests sample; they do not prove.

When a condition fails you still benefit, because you know which one to worry about. You do not get to skip the whole.

## Deciding which end-to-end tests to keep

Keep one when the answer to any of these is yes:

1. Does it cover a row in the table above?
2. Would the business stop if this journey broke?
3. Does it cross a seam that has no other check?

Otherwise move what it checks down to the box or the seam, watch that new check go red once, then delete the old test.
