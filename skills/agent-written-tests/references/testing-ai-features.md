# Testing a feature that uses AI

**Read when** the product contains a language model, a classifier, a ranking or an agent.

## Split what can be exact from what cannot

| Layer | Check | How |
|---|---|---|
| Ordinary code around the model | parsing, retries, limits, storage, permissions | normal tests, model stubbed |
| **Hard rules**, every answer | valid format, only allowed tools, no other tenant's data, refuses what it must, cites a document that exists | **enforced in code outside the model** (permissions, validators, allow-lists), and that code tested exactly; then look for holes with real outputs |
| **Quality**, on average | right, complete, helpful, in tone | graded set, pass rate with interval |
| Agents | end state, not the wording: was the booking made, once, for the right person? | sandbox with checkable state |
| Harm and abuse | injection through documents and web pages, data exfiltration, jailbreaks | adversarial set; permissions outside the model |

## The graded set

1. 50 to 200 real cases from logs and experts. Include the rare and the nasty, and cases where the right answer is "I don't know".
2. Write what a good answer must contain and must not. A person did this, not the model under test.
3. Hold some back. If you tune on all of it, you have measured your tuning.
4. Every bad answer from production becomes a case.

## Rates, not single runs

Run each case several times. **45 of 50 right is 90%, with a 95% interval of about 79% to 96%.** So 43 of 50 next week (86%) is
not evidence of a drop. Compare versions on the same cases, and look at which ones *flipped*, in both directions.

Set the threshold before the run. For hard rules one breach fails. But **zero seen is not zero**: no breach in *n* runs only
rules out rates above about 3 ÷ *n* (6% for 50 runs, 1.5% for 200). That is why the rule lives outside the model.

## Classifiers and rankings

Precision and recall at the threshold you ship, the cost of each kind of error, and both **for each group and segment**. A good average can
hide one group failing.

## A model as judge

Useful for volume. First have people grade 50 to 100 answers and compare. Use a narrow yes/no question for each criterion, shuffle
order in comparisons, watch for a preference for long answers, and recheck whenever either model changes.

## Watch for change

Pin the model version. Rerun the set when model, prompt, tools, documents or settings change, and on a schedule, since a hosted
model can change under you. In production sample answers, and track refusals, length, cost, time and corrections by users.

**Deeper:** `../../oracle-discipline/references/oracle-catalogue.md`, `../../../wiki/ai-and-testing.md`.
