# Testing before there is code

**Read when** a story, design or contract can still be changed with a pencil. The cheapest bugs are found here.

## Examples first

Take each rule and ask for **one real example with numbers**, then one that must be refused.

> Rule: gold members get double points from €100.
> Example: Ana, gold, pays €100.00 → 200 points. Ben, gold, pays €99.99 → 99.
> Question: is that before or after the voucher? ← found in four minutes

1. Rules on one list, examples under each, questions in red.
2. A question nobody can answer stops that rule, not the story.
3. More than about six rules: split the story.
4. The examples become the acceptance criteria, and the first tests. Write them before the code (acceptance-test-driven, if you want
   the name). Automate at the lowest level that can check the rule, not always through the UI.

## Reviewing a document, design or diff

| Kind | When | How |
|---|---|---|
| over the shoulder | small, low risk | ten minutes, now |
| pull request | every change | under about 400 lines; author says what worries them |
| walkthrough | new design, several teams | author leads, others ask "what if" |
| formal inspection | safety, law, money | roles, checklist, read alone first, log defects, re-inspect |

1. **Read alone before meeting.** Most defects are found reading, not talking.
2. **Give each reader one question:** What happens on failure? Who else writes this data? Can we go back? What does the other side send
   that we do not handle?
3. Criticise the work. Managers who score people on review findings will get no more findings.

## Things worth reading this early

Requirements, API schemas, database changes, rollout plans, alert rules, contracts, help text, test plans.

**Deeper:** `testability.md`, `risk-prompts.md`, `../../../wiki/strategy.md`.
