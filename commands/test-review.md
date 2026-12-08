---
description: Review tests, a change or a suite like a senior test engineer. One worst-first list; every finding names the bug that would get through.
argument-hint: "[file | folder | PR number; default: the working diff]"
---

# /test-review

Target: **$ARGUMENTS**. If that is empty, review the working changes:

```
!`git status --short 2>/dev/null | head -60; git diff HEAD --stat 2>/dev/null | tail -40`
```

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
