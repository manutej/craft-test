# Planting bugs

**Read when** you want evidence that a suite can catch something.

## By hand, ten minutes

Work on a scratch branch. Plant one at a time, run the suite, note red or green, undo.

1. Change a comparison: `<` to `<=`.
2. Drop a condition from an `if`.
3. Remove one side effect: the save, the publish, the audit line.
4. Return early with a plausible default.
5. Swap two arguments of the same type.
6. Do it twice: the charge, the email.
7. Catch an error and carry on.
8. Use local time instead of UTC.
9. Drop the permission check.
10. Return the first page only.

Someone other than the author of the tests should choose them.

| Green after planting | Means | Do |
|---|---|---|
| The code is never run | missing case | design one |
| Run but not checked | weak assertion | strengthen it |
| Behaviour truly unchanged | equivalent change | ignore; simplify the code |
| Checked, but retried, skipped or caught | broken harness | fix this first |

## With a tool

| Stack | Tool | Start with |
|---|---|---|
| Java | PIT | changed classes only |
| Python | mutmut, cosmic-ray | one risky module |
| JavaScript, TypeScript, C#, Scala | Stryker | changed files |

Check the current command line in the tool's own documentation.

1. Run on the change, not the repository.
2. Read survivors as questions: "would we care?" Fix only those where the answer is yes.
3. Do not gate on a global score. Report surviving mutants in review; Google shows them to reviewers on changed lines [S11].
4. Timeouts count as *not shown*, unless you know why.

## Seeing red on a fix

```
git worktree add --detach ../red <commit before the fix>     # a separate folder; your work is untouched
cp <the new test file> ../red/<same path>
cd ../red && <run the new test>                               # must fail, with the failure from the bug report
cd - && git worktree remove --force ../red
<run it again, with the fix>                                  # must pass
```

Avoid `git stash` for this: it does nothing when the fix is already committed, and a later `pop` can restore something else.

If it fails with an import error or a missing fixture, you have not seen it red.

**Deeper:** `../../../wiki/adequacy.md`.
