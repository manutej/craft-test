# UI testing: what is known

| Claim | Confidence | Source |
|---|---|---|
| Locate by role, label and text; use assertions that wait; isolate tests; do not test third parties | medium to high (tool authors, wide practice) | [S26] |
| UI suites have their own mix of flake causes: in one study of Mozilla's flaky tests, environment and test-runner problems ranked next after async and concurrency | medium (reported in S30) | [S30] |
| Some UI faults exist only in company: style leaks, overlays, duplicate ids, state by position | high (reproduced in Chromium, `skills/operadic-testing/examples/ui/run.mjs`) | |

## Where people disagree

1. **Test ids or accessible names.** Names test accessibility on the way, and break when copy changes or is translated. Ids are
   stable and invisible to users. Use names first, ids for things without a natural name such as a total.
2. **Page objects.** Helpful up to a point. Small components and fixtures age better than one class for each page.
3. **Visual testing.** Finds what assertions never state; needs discipline, or every diff is approved unread.
4. **Self-healing.** Less maintenance, at the risk of testing something else. We accept proposals as diffs only.
5. **Agents that drive the browser from a prompt.** Good explorers and poor gates: the path can differ each time. Let them find;
   let code check.

## Unknown

How often self-healing retargets wrongly in real use. We found no independent measurement.

## Use it

`skills/ui-testing/SKILL.md` · related: [determinism](determinism.md), [composition](composition.md)
