# Approved outputs: snapshots, golden files, visual baselines

**Read when** a test compares against a stored result.

Good for: large structured output, refactoring, generated documents, visual regressions. Bad as the only check of a rule.

## Rules

1. **Small.** One component, one document section. A reviewer should read the diff in under a minute.
2. **Stable.** Remove or fix times, ids, random order, machine paths *before* comparing.
3. **Readable.** Store formatted text. A binary needs a tool that shows the difference.
4. **Owned.** The first version and every change are approved by a named person who read it, in the pull request.
5. **Backed up.** The important facts inside it also have a direct assertion.
6. **Never updated by the same command that runs the tests in CI.**

## Reviewing a baseline change

| Diff | Do |
|---|---|
| Expected from this change, and only that | approve, say what changed |
| Expected, plus something else | the something else is the finding |
| Nobody can explain it | reject |
| Too big to read | reject; split the snapshot |

## Visual baselines

1. Pin browser, fonts, viewport, device scale. Turn off animation and the caret.
2. Compare components, plus a few whole pages.
3. Mask what truly varies. Each mask is a blind spot; list them.
4. A pixel threshold hides small real changes such as a missing minus sign. Keep it low, and assert important text directly.

**Deeper:** `oracle-catalogue.md`, `../../../wiki/oracles.md`.
