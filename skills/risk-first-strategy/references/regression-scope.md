# Choosing what to rerun

**Read when** a change is ready and running everything is too slow, or running only the changed file is too little.

## Follow the change outward

1. **Direct:** the changed code's own checks.
2. **Callers:** who uses it. Search, do not guess.
3. **Data:** who reads what it writes: reports, exports, caches, search index, other services.
4. **Neighbours in time:** jobs and users running at the same moment.
5. **Shared things:** library upgrades, config, base image, CSS tokens, feature flags. Small diff, wide reach.
6. **History:** every kept case from an earlier escape in this area.
7. **One journey** that earns the money, always.

| Change | Minimum |
|---|---|
| Copy or style | component checks, visual diff, one journey |
| Logic in one module | 1, 2, 6, 7 |
| Shared library, framework, runtime | everything; see `../../testing-as-work/references/upgrades-and-vendors.md` |
| Schema or event format | old code with new data **and** new code with old data; then 3 |
| Config or infrastructure | smoke test after deploy, in the real environment |
| Dependency outside your control | contract or sandbox check, plus the failure cases |
| Permissions | every role against every route touched, including no role |
| Feature flag | the state production has today, the next state, and **off after on** with data already written. A removal date; delete its tests with it |

## Running a selection safely

Run the selection on each push; run everything before release or nightly. When the full run catches what the
selection missed, add the missing link to the selection rule.

A test-selection tool sees code dependencies. It does not see data, time or config: lines 3, 4 and 5.

**Deeper:** `../../release-evidence/SKILL.md`, `../../../wiki/release.md`.
