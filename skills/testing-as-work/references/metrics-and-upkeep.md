# Numbers and upkeep

**Read when** someone wants a quality dashboard, or old tests eat your week.

## Numbers worth showing, as trends

| Number | Question it answers | Show next to it |
|---|---|---|
| escaped bugs by harm, and by the step that missed them | where is our hole? | releases in the period |
| top risks with no current evidence | what are we betting on? | who accepted each |
| time from push to a verdict people trust | does testing slow us down? | escapes |
| reds without a product cause | do people still believe red? | reds ignored |
| age of open serious bugs | do we fix what we find? | bugs closed as "won't fix" |

## Numbers that do harm

| Number | What people will do |
|---|---|
| bugs found per tester | report trivia; avoid helping developers prevent bugs |
| test cases written or run | split tests; keep useless ones |
| % automated | automate the easy and pointless |
| coverage target | execute code, assert nothing |
| pass rate | skip, retry, delete |
| zero open bugs | close them |

Asked for one of these? Ask what decision it is for, and offer a number that answers that question.

## Upkeep

1. **Measure a week.** Hours spent on tests that failed for no product reason. Say it out loud.
2. **Sort the pain by cause,** not by test: one bad fixture may break forty.
3. **Each month, fix one cause and delete some checks** (`../../right-level/references/moving-tests-down.md`).
4. **A change that breaks many tests** is feedback about the tests. Fix the shared cause in the same change.
5. **Give every suite an owner.** No owner for a quarter: it is off, and the risk goes on the list.

**Deeper:** `../../test-lead/references/suite-health-check.md`, `../../../wiki/work.md`.
