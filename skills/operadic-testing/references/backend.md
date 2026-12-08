# Operadic testing for backends

**Read when** the parts are services, modules, queues, jobs or databases.

## What crosses a backend seam

Go through this list for every wire. Each "don't know" is a case missing from the plan.

| | Ask |
|---|---|
| Unit and scale | Cents or units? Milliseconds or seconds? Percent as 10 or 0.1? |
| Identity | Which id? Can it repeat? Who makes it? |
| Absence | Missing, null, empty string, zero: four things or one? |
| Time | Zone? Inclusive end? Whose clock? |
| Errors | Which come back as errors, which as data, which as silence? |
| Delivery | Once, at least once, at most once? In order? |
| Size | Page size, payload limit, what happens at the limit? |
| Versions | Old sender with new receiver, and the reverse, during a deploy? |

## One check for each kind of seam

| Seam | Check that both sides answer to |
|---|---|
| HTTP, you own both ends | Consumer-driven contract: the consumer's examples are replayed against the real provider before either deploys. It checks messages, not side effects [S27]. |
| HTTP, third party | Recorded examples, re-verified against their sandbox on a schedule. The schedule is the test. |
| Queue or event | The producer's real serialiser writes; the consumer's real parser reads; both in one test, no broker needed. Then duplicates and reordering against the consumer. |
| Database | The real engine in a container, with real migrations. An in-memory substitute is a stand-in and owes a stand-in check. |
| Function call in one process | Types, plus one test that uses the real neighbour. |

## The five relations on a backend

1. **Substitution.** Run the same suite against the fake and the real repository. Run v1 and v2 of a service on the same
   recorded requests and compare the answers.
2. **Grouping.** Test service + database as one unit behind a fake gateway; then gateway + service as one unit over a fake store. Same request,
   same answer? If not, something is configured differently in one of the groupings.
3. **Independence.** Two orders for different customers **that do not compete for the same stock**, in both orders and then at once. Ignore
   sequence numbers. If the outcome differs, they share something.
4. **Identity.** Put a pass-through proxy in front. Headers, timeouts, body limits and encodings are what change.
5. **Relabel.** Same batch, shuffled: same totals. New ids everywhere: same amounts.

## Sagas and transactions

`reserve → charge → ship` is a whole with its own promise: *all of it or none of it*. No part can promise that. So at the
whole, for each step *k*, make step *k* fail and check the end state. Then make step *k* succeed but lose its reply, which
is the case teams forget, and retry.

## Worked example

`node examples/backend/run.mjs` plants five faults in a small order service:

| Fault | Units with mocks | One end-to-end test | The plan points at |
|---|---|---|---|
| rounding wrong in pricing | red | red | `box` pricing |
| checkout adds a cent | red | red | `box` checkout |
| cents read as whole units | green | red | `seam` checkout → payments |
| two parts that never talk share one "seen" set | green | red | `undrawn` in orders |
| real stock refuses 0, fake accepts | green | green | `stand-in` fakeInventory |

Read it fairly: units and one end-to-end test together already *detect* four of five. The plan adds **where**. The system was built to show
kinds of fault; it is not a benchmark.

**Deeper:** `what-does-not-compose.md`, `locating-faults.md`, `../../service-testing/SKILL.md`.
