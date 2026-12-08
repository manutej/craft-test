# The testing process

Eight steps and seven hand-offs. A step is work; a hand-off is the thing the next step can rely on. Read this when
you plan a piece of testing from start to finish, or when testing keeps "happening" and nobody can say what it found.

```
 1 Frame ─H1→ 2 Map ─H2→ 3 Design ─H3→ 4 Place ─H4→ 5 Build ─H5→ 6 Run+triage ─H6→ 7 Report ─H7→ 8 Learn ─┐
              ▲                                                                                              │
              └──────────────────────────── a changed risk map ──────────────────────────────────────────────┘
              exploration runs beside steps 2 to 7
```

## 1. Frame the decision

1. Ask who will decide something with your answer, what they will decide, and when.
2. Write the decision in one line: *"Maya decides on Thursday whether to open checkout to all customers."*
3. Ask what would make them say no. That is your first risk.

Goes wrong when: the goal is "test the feature". Nobody can finish that.

**Hand-off H1.** One decision, one decider, one date. Every risk will name who is hurt and how.

## 2. Map the risks

1. List failures, not features: *"charged twice"*, not *"payment"*.
2. Rank by harm times likelihood. Recently changed, complicated, or never-tested code raises likelihood.
3. Write down what you will **not** test, and who agreed.

Goes wrong when: every risk is "high". Force an order.

**Hand-off H2.** A ranked list. Every later case points back to a line in it. → `craft-test:risk-first-strategy`

## 3. Design cases and oracles

1. Pick the technique from the shape of the risk: ranges, rules, states, combinations, sequences.
2. For each case write the expected result **and where it came from**.
3. If you cannot say what correct looks like, stop. That is a requirement question, and finding it now is cheap.

Goes wrong when: the expected value is filled in after the first run.

**Hand-off H3.** Cases with sourced expectations, written before the code runs. → `case-design`, `oracle-discipline`

## 4. Place each check

1. Choose the cheapest level that can still see this failure.
2. Choose real or stand-in for each neighbour. For every stand-in, name the check that keeps it honest.
3. Choose the environment, and say how it differs from production.

Goes wrong when: everything lands end to end because that is where the team has a framework.

**Hand-off H4.** Level, neighbours and environment for each check. → `right-level`, `operadic-testing`

## 5. Build it and make it fail

1. Write the check. Run it against code that has the fault: the old revision, or a bug you plant.
2. Read the failure message as if you were on call. If it does not say what broke, improve it.
3. Remove the fault. Watch it pass. Run it twice, and in a different order.

Goes wrong when: the first run is green and everyone moves on.

**Hand-off H5.** A check seen red, then green, with revision, command, seed and environment. → `suite-strength`, `determinism`

## 6. Run and triage

Give every red one of six labels, with evidence:

| Label | Meaning | Who moves next |
|---|---|---|
| **product** | the product does the wrong thing | bug report |
| **test** | the check is wrong | fix it openly: quote the requirement, own commit |
| **environment** | something outside the product and the test | fix it, and ask whether production could do the same |
| **data** | the data was not what the check assumed | make the check create its own data |
| **requirement** | test and product each follow a reasonable reading | a person decides |
| **unknown** | not explained yet | stays open, has an owner |

Goes wrong when: a seventh label appears, "flaky, re-ran, fine". An intermittent failure is *unknown* until explained,
and an intermittent failure in the **product** is a product bug.

**Hand-off H6.** No unlabelled reds. → `release-evidence`, `determinism`

## 7. Report

Three layers, in this order:

1. The product: what we know, what worries us.
2. The testing: what we did, what we did not do, and why.
3. The limits: what got in the way, and what it would take to know more.

Goes wrong when: the report is a pass rate. "98% passed" says nothing about the other 2% or about what was never tried.

**Hand-off H7.** The decider has the answer they asked for in step 1, with the doubts and gaps in it. → `release-evidence`, `explore-and-report`

## 8. Learn

For every bug that got past you, ask five questions:

1. Which step let it through? (Never mapped? Mapped but no case? Case but wrong oracle? Wrong level? Red but waved off?)
2. What is the cheapest check that would have caught it?
3. What else could get through the same hole?
4. Which check can we delete because it never helps?
5. What changes in the risk map?

Keep the case forever; change the map today. A new regression test without a changed map fixes one bug and leaves the hole.

## How big should this be?

| Change | Do |
|---|---|
| Wording with no legal, price or safety meaning | Steps 5 and 6: run what exists. |
| Small bug fix; removing "dead" code | One line for step 1; a check seen red; look for the same fault next door. For removal, also search config, jobs, stored names and reused flags. |
| Feature | All eight, about a page in total. |
| Money, safety, identity, data migration, many users | All eight, written down, with a second person at steps 3 and 7. |

## Where the process starts early

Testers earn most before code exists. In refinement, ask: *How will we know this works? What happens when it doesn't?
What can't we control or observe?* Each answer is a requirement, an error path, or a testability request: a seam,
a clock you can set, an id in the log. See `skills/risk-first-strategy/references/before-code.md` and
`skills/risk-first-strategy/references/testability.md`. Who does what, week by week: `skills/testing-as-work/references/working-with-people.md`.

## Why these hand-offs

Documented failures that went through these gaps:

| Hand-off | Example | Source |
|---|---|---|
| H3 | Tests generated from faulty code assert the fault as expected | [S05], [S06] |
| H2 | Most catastrophic failures in five distributed systems came from wrong handling of errors the software had already signalled: error paths nobody had mapped | [S13] |
| H4 | CrowdStrike, July 2024: one side validated 21 inputs, the other supplied 20, and tests used a wildcard in the 21st | [S01] |
| H5 | Coverage alone is a weak guide to fault detection | [S08], disputed in [S29] |
| H6 | Knight Capital, 2012: 97 automated warning emails, nobody whose job it was to read them | [S52] |
| H6 | At Google, about 84% of pass-to-fail transitions involved a flaky test, so a real red is easy to wave off | [S02] |

Sources: [SOURCES.md](SOURCES.md). The map of the whole space: [MAP.md](MAP.md).
