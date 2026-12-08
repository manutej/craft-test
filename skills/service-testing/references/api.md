# Testing an API

**Read when** there is an endpoint in front of you.

## One test that does its job

```python
def test_cancelling_a_paid_order_refunds_once_and_frees_stock(api, db, mail):
    order = given_paid_order(db, customer="ana", sku="mug", qty=2, total_cents=2400)

    r = api.as_("ana").post(f"/orders/{order.id}/cancel", headers={"Idempotency-Key": "k1"})

    assert r.status_code == 200
    assert r.json()["status"] == "cancelled"
    assert db.refunds(order.id) == [2400]            # state
    assert db.stock("mug") == 10                     # state elsewhere
    assert mail.subjects_to("ana") == ["Your order was cancelled"]   # side effect
```

Then the same call with the same key: same answer, still one refund, still one email.

## Permission grid

Make it a table and generate the tests. Deny by default: a new route without a row fails the build.

| Route | nobody | customer, own | customer, other's | support | admin |
|---|---|---|---|---|---|
| GET /orders/{id} | 401 | 200 | 404 | 200 | 200 |
| POST /orders/{id}/cancel | 401 | 200 | 404 | 403 | 200 |

Whether "other's" is 403 or 404 is a decision; write it down. Also check ids **inside the body** and in list filters, not
only in the path.

## From a schema

If there is an OpenAPI or GraphQL schema, generate requests from it (Schemathesis, RESTler). Check: no 5xx, responses
match the schema, invalid requests refused. It finds crashes, not wrong answers. Run it on every merge with a fixed seed,
and longer at night with a new seed that is recorded.

## Often forgotten

- `PATCH` with a missing field against a field set to null.
- Extra fields: ignored, refused, or (bad) saved, as in `"role": "admin"`.
- Two filters together; sorting with equal values; a cursor that outlives its row.
- `Accept`, charset, gzip, large body, trailing slash.
- Rate limits: the answer, and whether one tenant can use up another's.
- GraphQL: errors inside a 200, depth limits, permission on each *field*.

**Deeper:** `async-and-concurrency.md`, `../../quality-attributes/references/security.md`, `../../../wiki/service.md`.
