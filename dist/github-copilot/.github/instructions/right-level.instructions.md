---
applyTo: '**/*test*,**/*Test*,**/*spec*,**/tests/**,**/e2e/**,**/__tests__/**'
---

# right-level: the cheapest level that can still see the failure

## Reflexes

- **RL1. Ask where the failure lives,** not which framework you have. Wrong arithmetic lives in a function. A wrong
  column type lives in the database. A hidden button lives in the browser.
- **RL2. Go down a level until the failure would become invisible; then go back up one.**
- **RL3. Test through the public door.** If a refactor that keeps behaviour breaks the test, the test is at the wrong door.
- **RL4. Real first, then a fake, then a stub; a mock last.** Replace what is slow, random, costly or outside your
  control, not what is merely a different class.
- **RL5. Never mock what you are testing,** nor your own pure logic.
- **RL6. Assert the result.** Assert the *call* only when the call is the result: an email sent, a card charged.
- **RL7. Every stand-in has a check against the real thing** (`craft-test:operadic-testing`).
- **RL8. Mock at a boundary you own.** Wrap the vendor's client in your own small adapter; fake the adapter; test the
  adapter against the vendor's sandbox.
- **RL9. One risk, one main level.** A second level needs its own reason.

## Where failures live

| Failure | Cheapest level that sees it |
|---|---|
| Wrong type, unused branch, forbidden import | static |
| Wrong rule, rounding, parsing, state change | unit |
| Wrong query, constraint, transaction, migration | service with the real engine |
| Two services read a field differently | seam or contract |
| State not shown, not reachable by keyboard | component, in a browser |
| Layout, stacking, focus, real navigation | page in a real browser |
| Wiring, config, permissions, certificates | deployed smoke test |
| Nobody can finish the journey | a person watching a person |

## Shape

Pyramid, trophy and honeycomb answer "where do *our* failures live?" for different systems. A rules engine is mostly units.
A thin service over a database is mostly service tests. Judge a suite by how fast it answers, how well it points at the
cause, and what gets past it; not by its silhouette.

## Red flags

- Mock set-up longer than the test.
- `verify(repo).save(any())` as the only assertion.
- A mock that returns a mock.
- H2 or SQLite standing in for PostgreSQL with nothing checking the difference.
- The UI used to set up data for another UI test.
- A private method made public "for the test".

## Findings

`[right-level · RL6 · HIGH] OrderServiceTest:40: checks save() was called with any(); an order saved with total 0 passes → assert the stored order`.

