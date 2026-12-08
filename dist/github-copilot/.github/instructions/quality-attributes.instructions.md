---
applyTo: '**/*test*,**/*Test*,**/*spec*,**/tests/**,**/e2e/**,**/__tests__/**'
---

# quality-attributes: turn "fast, safe, usable" into something that can fail

## Reflexes

- **QA1. No number, no test.** "Fast" becomes "95% of searches under 400 ms at 200 a second". If nobody will set the
  number, measure today's and propose it.
- **QA2. Test under the conditions that matter:** real data size, real mix, real limits, other things running.
- **QA3. A scan is a start.** Tools find known patterns. People find the rest. Report both, separately.
- **QA4. Percentiles, never averages.** And never average percentiles across machines.
- **QA5. Keep the request rate fixed when the system slows down,** or the tool hides the problem.
- **QA6. Break one thing on purpose, small and reversible,** with a prediction written first.
- **QA7. Only test what you are cleared to test.** Written permission, scope, time window, stop contact.
- **QA8. Check that you would know.** For each failure you cause, does an alarm, a log line or a dashboard show it?

## Make it testable

| They say | Ask | Becomes |
|---|---|---|
| "fast" | which action, how many users, what share, on what device? | p95 of checkout under 800 ms at 50 a second |
| "secure" | who must not be able to do what? | no tenant reads another's invoice by any route |
| "accessible" | who must be able to finish what? | place an order by keyboard and by screen reader |
| "reliable" | what may fail, and what must still work? | search down: browsing and buying still work |
| "scales" | from what to what, by when? | ten times today's orders, p95 unchanged |

## Red flags

- A load test on an empty database, from one laptop, for a minute.
- "Axe passes, so we are accessible." Automated findings touched 16 of 50 WCAG 2.1 AA criteria in the tool vendor's own
  study.
- Dependency scan green, and nobody ever tried someone else's id.
- The first failover happens in production.

## Findings

`[quality-attributes · QA5 · HIGH] load.js: fixed virtual users, so the rate falls when the API slows; p99 is understated → use an arrival-rate model`.

