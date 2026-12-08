# Gates that fail closed

**Read when** you write or review a CI pipeline.

## How gates pass on nothing

| Hole | Plug |
|---|---|
| No tests matched the pattern | fail on zero, and on a sudden drop: store a minimum count |
| `command \| tee log` | `set -o pipefail` |
| `\|\| true`, `continue-on-error` | remove; if a job may fail, it is not a gate |
| Job skipped by a filter counts as passed | one final job that checks every needed job really succeeded |
| `.only`, `fdescribe`, focused tests | lint rule, or the runner's forbid-only option |
| Retried to green | passes on retry reported and counted |
| Report parsed by a script that swallows errors | no report = red |
| Tested commit ≠ merged commit | test the merge result; use a merge queue |
| Tested image ≠ deployed image | promote by digest; never rebuild |
| Threshold lowered in the same pull request | gate config has its own owners |

## Order by speed and by what it catches

1. Seconds: format, types, lint, secrets.
2. Under 5 minutes: unit, component, seams. Blocks the merge.
3. Under 15: services with real engines, a few journeys. Blocks the merge.
4. Nightly: everything, random order, long generated runs, performance trend, contract checks against third parties. A red
   here has an owner by 10:00.
5. After deploy: smoke, canary.

These times are targets from practice. The test is whether people wait for it.

## Prove the gate

Keep a script or a branch that plants one failure of each kind: failing test, no tests, crash, timeout, skipped job. Run it
when the pipeline changes. Each must be red.

With agentic-test-harness in the repository, `harness gate` covers revision binding, zero tests, skips and flakes. You still
need the plugs around it.

**Deeper:** `triage.md`, `../../../wiki/release.md`.
