# Automate, or not

**Read when** someone says "automate this", or you are choosing a tool.

| Question | Automate | Leave to a person, or drop |
|---|---|---|
| How often will it run? | every merge, every release | once or twice |
| Is there one right answer a machine can check? | yes | taste, trust, "does this feel right" |
| Is the thing stable? | the rule is settled | the screen changes weekly |
| What does a miss cost? | money, data, safety | a cosmetic slip |
| Can a lower level do it? | yes: do it there | |
| Who will fix it when it breaks? | a named team | "QA" |

Two or more on the right: do not automate yet. Write one line about how to check it by hand.

## Not all or nothing

Automate the **set-up** and explore by hand. Automate the **collecting** (screenshots of forty pages) and let a person look.
Automate the **comparison** and let a person judge the difference. These often pay back faster than a full script.

## A manual case worth keeping

Purpose, starting state, what to look for, why it is not automated, last run, retire when. Not click-by-click steps: those
belong in code. One home for each case: the code **or** the tool, never both.

## Choosing a tool

1. Write down the three failures it must catch here.
2. Try two tools on your **worst** page or service for a day each. Not on the demo.
3. Ask: can it fail closed? Does the test live in version control? Can we read a failure in a minute? Can we leave?
4. Run it in the real pipeline for two weeks before you promise anything.

**Deeper:** `metrics-and-upkeep.md`, `../../right-level/SKILL.md`, `../../../wiki/work.md`.
