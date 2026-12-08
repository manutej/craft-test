# Performance

**Read when** you plan, run or read a load test.

## Choose the question

| Question | Test |
|---|---|
| Is this change slower? | same small load, before and after, several runs each |
| Do we meet the target? | expected peak, 30 minutes or more |
| Where does it break, and how? | raise the rate step by step; watch *how* it fails |
| Does it last? | normal load for hours: leaks, log disks, connection pools |
| A sudden rush? | jump to five times; does it recover when the rush ends? |

## Set it up honestly

1. Data of real size and skew, including your largest customer.
2. Real mix of actions and think time, from access logs (the *operational profile*).
3. **Open model** for public traffic: new requests arrive at a fixed rate whether or not old ones finished. Closed model
   only for a fixed pool of workers. Measure from when a request *should* have been sent.
4. Different keys, or you only test the cache.
5. Warm up, then measure. Say what was discarded.
6. Check that the load generator itself is not the limit. Look for dropped iterations.

## Read it

- p50, p95, p99, max, as curves over time. One number hides the shape.
- Successes and failures **separately**. Fast errors make a broken system look quick.
- Rate achieved against rate asked.
- The first resource that stops growing is the first *suspect*: CPU, pool, lock, disk, a downstream limit. A full pool is often only the symptom of
  a slow query.

## Is it really slower?

Run A, B, A, B at least five times each. If the A runs differ among themselves as much as A differs from B, you have not
measured anything yet. Do not gate merges on one noisy run; gate on counts that do not vary (queries per request, bytes
sent) and trend the rest.

## In the browser

Largest paint, response to input, layout shift: from real users where possible, and a mid-range phone on a slow network in
the lab.

**Deeper:** `../../operadic-testing/references/what-does-not-compose.md`, `../../../wiki/quality-attributes.md`.
