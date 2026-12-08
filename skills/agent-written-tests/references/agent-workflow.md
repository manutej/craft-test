# A workflow for agents that write tests

**Read when** you set up an agent, or several, to produce tests.

1. **Case writer.** Input: the story, the public interface, the risk map. *Not* the implementation. Output: a table of case,
   expected value and source. Unsourced rows are marked `ASK`.
2. **Person.** Reads the table. Two minutes for most, carefully for the top risks. Answers every `ASK`.
3. **Test writer.** Turns the table into tests. Values are copied from the table, unchanged.
4. **See red.** New behaviour: red on the old code, each test for its own reason (an import error is not a reason). Kept behaviour or a new
   module: green first, then red on a planted bug.
5. **Builder.** Makes them pass. Tests are read-only (file permissions, code owners or a hook, not a polite request).
6. **Breaker.** Fresh context. Plants ten plausible bugs, one at a time (`../../suite-strength/references/planting-bugs.md`).
   Reports survivors.
7. **Judge.** CI, on a clean checkout. Reports counts, skips and the diff of the test files.

Small change? Keep 1, any `ASK` from 2, 4, two planted bugs, and 7. Those stop tests from agreeing with the bug.

## Prompt for the case writer

```
You design tests. You will not see the implementation.
Requirement: <text>      Public interface: <signatures or API schema>      Risks: <ranked list>
Return a table: id | risk | situation | input | expected | source of expected (quote the requirement) | why this case
Rules: work out expected values yourself and show the sum. If the requirement does not settle it, write ASK and the two
readings. Include boundaries, refusals, repeats and failures of dependencies. At most 15 rows; drop any row that would
fail for the same reason as another.
```

## What to automate, what to keep

| Give to agents | Keep with people |
|---|---|
| Case ideas, boundary lists, builders, boilerplate | what matters, what correct means |
| Planting bugs, shrinking failures, grouping reds | accepting risk |
| Proposing locator repairs as diffs | approving baselines |
| First pass of exploration, with a log | judging taste, trust and harm |

**Deeper:** `tamper-checks.md`, `../../../wiki/ai-and-testing.md`.
