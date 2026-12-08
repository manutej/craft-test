# Suite strength: what is known

| Claim | Confidence | Source |
|---|---|---|
| Coverage and effectiveness correlate only low to moderately once suite size is controlled | **contested** | [S08] |
| Suite size is *not* a confounder to control for in that way | contested, the other side | [S29] |
| Mutant detection correlates with real-fault detection, independently of coverage | medium to high | [S10] |
| At Google, mutants shown in review led to more and better tests, and were coupled with real faults | medium (one company, about 15 million mutants) | [S11] |
| The number of assertions goes with effectiveness | medium | [S09] |

## What to do while researchers argue

Both sides of the coverage debate agree on two things that matter in practice: code that never runs is not tested, and code that
runs is not thereby tested. So read the gaps, and do not set a target. Targets get met with tests that assert nothing.

## Where people disagree

1. **Coverage targets.** Some organisations use a floor (say 60%) to stop total neglect. That is defensible on *changed lines*,
   with review. A high global target is not.
2. **Mutation score as a gate.** Equivalent mutants and slow runs make a global gate painful. On changed lines, as a comment to
   the reviewer, it works.
3. **Deleting tests.** Some never delete. Tests cost time on every run and every change; one that never helps is a cost.

## Unknown

Whether planting ten bugs by hand predicts anything beyond the module where you did it. We use it because it changes minds in ten
minutes.

## Use it

`skills/suite-strength/SKILL.md`
