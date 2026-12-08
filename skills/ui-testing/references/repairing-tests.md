# Repairing a broken UI test

**Read when** a UI test went red after a change, or a tool offers to heal it.

## First: is it the test?

Do the steps by hand, as a user. Then:

| By hand | Then it is | Do |
|---|---|---|
| Works, looks the same | test | repair the locator or the wait |
| Works, but text, role or order changed | requirement | ask whether it was meant; then change the test on purpose |
| Works sometimes | product or environment | it is a bug until explained |
| Does not work | product | report it; leave the test red |

## A repair may

- change *how* an element is found;
- change *which condition* is waited for, if it only says "ready". A wait that states an outcome ("Paid") is an assertion.

## A repair may not

- change or remove an assertion;
- add `force`, a sleep, a retry or a longer timeout to get past something;
- pick a different element because it is nearby;
- catch the error.

## Self-healing tools and agents

They are useful for proposing. Accept a proposal when:

1. It is a diff in version control, not a change at run time.
2. The new target has the **same role and accessible name** as the old one.
3. The assertions are identical, byte for byte.
4. The test still goes red when you break the feature.

The classic failure: "Delete" disappears from the page, the tool heals to "Archive", and the test stays green.

**Deeper:** `../../agent-written-tests/SKILL.md`, `../../determinism/references/flake-hunt.md`, `../../../wiki/ui.md`.
