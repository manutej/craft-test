# Resilience

**Read when** the system depends on anything that can fail. Start in a test environment; production comes last, with
permission, a small share of traffic and a stop button.

## One experiment

1. **Steady state:** what number shows users are fine? Orders a minute.
2. **Prediction:** "If recommendations are down, orders a minute do not change."
3. **Break one thing.** Smallest scope, shortest time.
4. **Watch:** the number, the alarm, the person on call.
5. **Stop and restore.** Is it really back to normal? Backlogs, half-done work, caches.
6. **Record:** held, broke, or *we could not tell*. The last is a finding about observability.

## What to break first

| Break | Look for |
|---|---|
| Dependency **slow** (worse than down) | threads pile up, timeouts longer than the user's patience |
| Dependency down, then back | retry storm, circuit that never closes |
| Reply lost after success | done twice |
| Process killed mid-work | half-finished state, lost message |
| Database failover | writes lost, connections stuck to the old one |
| Disk full, certificate expired, clock wrong | unclear errors |
| Whole zone gone | is the spare real, and big enough? |
| **Restore from backup** | does it work, how long, what is missing? |

Test the last one first. GitLab found out during an outage in 2017 that its backups could not be used [S53].

**Restore into an isolated network,** with production-grade access control, and with mail, payments, webhooks and schedulers switched off *before*
it starts; otherwise the copy writes to your customers. Delete it afterwards and record that.

**Test the alarm too.** Cause the condition; a person gets the message and knows what to do. Knight Capital's systems sent 97 warning emails that
nobody acted on [S52].

## Error handlers

Most teams never execute them. For each `catch` on a risky path: force the error, then check the state, the message to the
user, the log line and the alarm. In Yuan et al., 92% of catastrophic failures came from this code [S13].

**Deeper:** `../../service-testing/references/async-and-concurrency.md`, `../../../wiki/quality-attributes.md`.
