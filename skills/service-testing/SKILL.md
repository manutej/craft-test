---
name: service-testing
description: >-
  Tests backends: HTTP and GraphQL APIs, queues and events, databases, migrations, scheduled jobs, data pipelines,
  transactions, idempotency, concurrency and authorisation. Use for "test this API / endpoint / consumer / migration /
  job", "integration tests", "contract tests", "backend testing". Catches status-code-only checks, in-memory databases
  posing as real ones, untested retries and duplicates, missing permission checks and migrations tried only on empty tables.
---

# service-testing: the state left behind matters more than the response

## Reflexes

- **SV1. Check three things: the answer, the state, the side effects.** A 200 with nothing saved is a failure.
- **SV2. Use the real engine.** Same database and major version, real migrations, in a container. Cloud-only database: a short-lived real
  schema; an emulator is a stand-in and owes a stand-in check.
- **SV3. Send it twice.** Every create, charge, message and job; then twice *at once*. Same key: one effect. No key: decide what should
  happen and write it down.
- **SV4. Break each dependency four ways:** slow, error, garbage, and *succeeded but the reply was lost*.
- **SV5. Try it as nobody, as the wrong role, and as another tenant.** For every route and every id in it.
- **SV6. Bad input gets a 4xx that says which field.** Never a 500. A 200 only where the protocol reports errors in the body (GraphQL,
  batches); then assert the error there.
- **SV7. Check errors as carefully as successes:** shape, code, message, nothing leaked, nothing half-saved.
- **SV8. Old and new must live together** for the length of a deploy: old code with new data, new code with old data.
- **SV9. Contracts check the message; service tests check the meaning** [S27]. You need both.
- **SV10. Wait for a condition, not a duration,** when work is asynchronous. And check the thing that must *not* happen by
  waiting for a later marker event, not by sleeping.

## For any endpoint, in this order

1. One valid request: answer, state, side effects.
2. Not logged in; wrong role; someone else's id.
3. Each field: missing, wrong type, at the limit, over it.
4. Same request again; two at once.
5. Not found, already done, not allowed in this state.
6. Lists: empty, exactly one page, one more than a page, stable order, changed while paging.
7. Each dependency failing.

## Red flags

- `assert r.status_code == 200` and nothing else.
- Tests that pass only because the database was seeded by hand.
- Event consumers tested with the producer's class and not its bytes.
- No test mentions "twice", "again", "timeout" or "other tenant".
- Migration tested on an empty database.

## Findings

`[service-testing · SV5 · HIGH] test_invoices.py: every test uses the owner; GET /invoices/{id} with another tenant's id is never tried → add it`.

## Read when

| You are… | Read |
|---|---|
| Testing an API | `references/api.md` |
| Testing queues, events, jobs, retries, races | `references/async-and-concurrency.md` |
| Testing a migration, a database rule or a data pipeline | `references/data-and-migrations.md` |
| Testing how services fit together | `../operadic-testing/references/backend.md` |
| Writing in Python, Java or TypeScript | `../../references/lang/{python,java,typescript}.md` |
| Asked for evidence | `../../wiki/service.md` |
