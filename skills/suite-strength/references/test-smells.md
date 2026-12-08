# Test smells, by what they cost

**Read when** you review test code. Worst first. Each row names the cost; without a cost, leave the test alone.

| Smell | Cost | Fix |
|---|---|---|
| **Cannot fail** | false confidence | see the table in SKILL.md |
| **Copied oracle**: expected value came from output | locks in the bug | work it out from the rule |
| **Mystery guest**: depends on a file, row or account you cannot see in the test | nobody dares change the data | create the data in the test |
| **Shared fixture that tests change** | order dependence | build fresh, or make it read-only |
| **Structure-bound**: breaks on rename or refactor | refactoring stops | go through the public door |
| **Eager**: checks six behaviours | the first failure hides five | split by behaviour |
| **Logic in the test**: ifs, loops, helpers that compute | the test has its own bugs | literal values |
| **Irrelevant detail**: 30 lines of set-up, 2 matter | nobody can see the point | builder with defaults; show only what matters |
| **Vague name** | a red tells you nothing | name the situation and the outcome |
| **Assertion roulette**: twelve bare asserts | which one failed? | compare one object, or add messages |
| **Sleepy** | slow and flaky | wait for a condition |
| **Commented or skipped** with no owner and date | silently missing | fix, delete, or give it both |

## A test worth reading

```python
def test_refund_after_partial_shipment_covers_only_unshipped_items():
    order = an_order().with_items(("mug", 1200), ("tea", 800)).shipped("mug").paid().build()

    refund = refund_cancelled(order)

    assert refund.amount_cents == 800        # policy 7.1: shipped items are not refunded
```

Situation, action, outcome, reason. Nothing else.

## Leave these alone

Some duplication between tests. Several assertions about one behaviour. Long descriptive names. A slow test that guards
the most important journey. A fixed "magic" number that came from the requirement.

**Deeper:** `planting-bugs.md`, `../../../wiki/adequacy.md`.
