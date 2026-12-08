# Testing as work: what is known

This page rests more on practice than on studies. The topics come from outside: ISTQB [S55], SWEBOK [S56] and HTSM [S22] all treat them
as core, and our first draft had missed them.

| Claim | Confidence | Source |
|---|---|---|
| Estimation, traceability, metrics, roles and reviews belong to the body of knowledge | high | [S55][S56] |
| A measure that becomes a target changes behaviour | high as a pattern (Goodhart); effects vary | |
| Independent testers find different defects from authors | medium (long practice) | [S55] |

## Where people disagree

1. **Test cases in a tool, or in code.** Code ages with the product; tools are readable for auditors and managers. One home for each case;
   generate the other view.
2. **Separate test team.** Useful for independence and scarce skills; slow and distant when overdone. Most product teams now mix.
3. **UAT in agile teams.** Some say continuous feedback replaces it. For replacing a system people run a business on, it does not.
4. **No estimates.** Fine when the order of work is all that matters. When someone must choose a date, give a range.

## Unknown

Whether any single quality metric predicts customer harm across companies. We found none to recommend.

## Use it

`skills/testing-as-work/SKILL.md` · related: [strategy](strategy.md), [release](release.md), [process](PROCESS.md)
