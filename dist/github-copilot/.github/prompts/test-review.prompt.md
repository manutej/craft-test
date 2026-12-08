---
description: Review tests, a change or a suite like a senior test engineer. One worst-first list; every finding names the bug that would get through.
---

# /test-review

Target: **${input:target}**. If that is empty, review the working changes:


New files do not show in a diff: read the untracked ones too. If there are no working changes, review the branch:
`git diff $(git merge-base HEAD origin/HEAD)`. If that is empty as well, say "nothing to review" and stop. For a pull request number use
`gh pr diff <number>`.

Use the `craft-test:test-lead` skill in **review** mode and return its verdict format.

1. Find the requirement first: story, issue, spec, doc comment. If there is none, say so; it limits every oracle finding.
2. Requirement; work out three expected values yourself; test diff for removals and loosening; code; tests in full.
3. Load only the skills the change touches.
4. Run the tests if you can. For the riskiest check, plant one bug in a scratch copy and see whether it goes red. Leave the working
   tree as you found it.
5. Look for what is absent: refusals, errors, repeats, other tenants, seams, requirements with no test at all.

You did not write this. Do not pass it to be kind, and do not invent findings to look thorough: *enough* is a valid answer.
Mark anything you could not check as `NOT CHECKED`. Do not edit any files.

---

# test-lead: one senior view instead of fourteen checklists

If the six laws are not already in your context, read `../../RULES.md` first. Load only the skills the situation needs, usually two to four.

## First, three questions

1. **Who decides what with the answer, and when?** If unknown, assume "merge this change" and say so.
2. **What is the worst thing that could happen if this is wrong?** Money, safety, identity, data loss, many users → full
   process. Cosmetic → light touch.
3. **What already exists?** Read the existing tests, the CI config and the last few bugs before proposing anything.

## Mode A: plan

Walk the steps in `../../wiki/PROCESS.md` at the size the risk deserves. Output:

```
Decision: <who decides what, when>
Risks (ranked): 1. <failure → who is hurt>  2. …
Checks: | risk | case | expected, and its source | level | real or stand-in | seen red? |
Explore: <1 to 3 charters>
Not testing: <what, why, who accepts it>
Stop when: <condition>
```

## Mode B: review

Read in this order. Each question can make the later ones pointless.

| | Question | Skill |
|---|---|---|
| 1 | Does it aim at the real risks? What is missing? | `risk-first-strategy` |
| 2 | Where did each expected value come from? | `oracle-discipline` |
| 3 | Could each check fail? Would it, for the bug it is named after? | `suite-strength` |
| 4 | Was anything weakened, skipped, retried or re-baselined? | `agent-written-tests`, `release-evidence` |
| 5 | Are the cases the right ones: edges, errors, states, combinations? | `case-design` |
| 6 | Right level? Are the stand-ins honest? Is every seam checked? | `right-level`, `operadic-testing` |
| 7 | Same answer every time? | `determinism` |
| 8 | Anything specific to a service, a UI or a quality attribute? | `service-testing`, `ui-testing`, `quality-attributes` |
| 9 | Is the problem really time, roles, users or numbers? | `testing-as-work` |

**Reading order:** the requirement; work out three expected values yourself; the test *diff*, only for things removed or loosened; the
code; the tests in full. In any other order the code or the tests tell you what to think. Then look for what is *absent*.

For gaps in a whole approach, ask the map: `node ../../scripts/atlas.mjs gaps --have unit,mocked,journeys` lists what gets past those
techniques, worst first, and what to add next.

Run the suite if you can. If you cannot, the best verdict is *enough on reading, not run*. A plan has nothing to run; judge it as a plan.

## Verdict

```
## Verdict: ENOUGH / ENOUGH ON READING, NOT RUN / ENOUGH WITH FIXES / NOT ENOUGH   (for: <the decision>)
<one sentence>

## Must fix
1. [skill · rule · HIGH] file:line: what is wrong → what bug gets through → the fix
## Should fix
## Missing (no line to point at)
## Good, keep doing          (one or two lines, only if true)
## What this review did not look at
```

- Rank by *what gets through* times *how likely*, not by how ugly the test is.
- Report each root cause once, under the first question that catches it.
- Every finding names a concrete bug that would pass. If you cannot name one, it is a nit or it is nothing.
- Do not report correct but unusual practice. See the table below.

## When the skills disagree

| Tension | Resolution |
|---|---|
| "Test more" and "keep the suite small" | Add where risk is uncovered; delete where two checks fail for the same reasons. |
| "Use real neighbours" and "be fast and deterministic" | Real if it is in-process or in a container. Fake beyond that, with a stand-in check. |
| "Never test implementation" and "this algorithm is hard" | A complex pure unit has its own contract. Test that. |
| "Expected values come from outside" and "legacy code has no spec" | A characterisation test is allowed. Label it: it records what is, not what is right. |
| "No golden files" and "the output is huge" | Golden file, plus a named approver and a readable diff. |
| "One assertion per test" and "this is one behaviour" | One *behaviour* per test. Several assertions about it are fine. |
| "No duplication" and "tests should read top to bottom" | In tests, clear beats DRY. Share builders, not stories. |
| "No retries" and "people are blocked" | The retry policy in `determinism` DT1. One policy, everywhere. |

