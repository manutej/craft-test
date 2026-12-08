# Queues, jobs, retries and races

**Read when** work happens later, again, or at the same time.

## A message consumer

Feed it the producer's **real bytes**, then:

| Delivery | Must be true |
|---|---|
| once | effect happens |
| twice | effect happens once |
| out of order | ends in the same state, or refuses clearly |
| newer, then older version | newer wins |
| unknown field | ignored |
| unknown type or enum value | parked with an alarm, unless the contract says it is safe to skip |
| cannot be parsed | goes to the dead-letter queue; the rest continue |
| crash after the effect, before the acknowledgement | after restart, still once |
| ten minutes late | still valid, or refused on purpose |

## A scheduled job

Ran twice · did not run · still running when the next starts · killed half-way and restarted · runs across midnight or a
clock change · nothing to do · a million things to do · one bad item among good ones.

## A race, without luck

Do not start 50 threads and hope. Force the order you fear:

1. Name the two steps that must not interleave: *read stock* and *write stock*.
2. Put a pause between them that the test controls: a barrier, a hook, a database lock held by the test.
3. Start A and stop it after the read. Start B **with a time limit**: finishing and waiting for A's lock are both fine. Let A go on. Join
   both with a timeout. ("Run B completely" would hang on correct code that locks.)
4. Assert the invariant: stock is never negative, one winner.

Keep a short random stress run beside it for orders you did not think of. Record the seed.

For important distributed logic, **deterministic simulation** is stronger: the real code runs in a simulated world where one seed drives
clock, network, crashes and scheduler, so every failure replays. It needs those four things to be injectable from the start. Almost all failures
in Yuan et al.'s five systems needed three nodes or fewer to reproduce [S13], so small clusters are worth testing.

## Waiting without sleeping

```python
wait_until(lambda: db.status(order) == "paid", timeout=10, message="order never became paid")
```

To show that something did **not** happen, send a later marker through the same path and wait for *that*. Then check that
the unwanted effect is absent. This works only where order is kept; otherwise check after the queue is drained.

**Deeper:** `../../determinism/SKILL.md`, `../../operadic-testing/references/backend.md`, `../../../wiki/service.md`.
