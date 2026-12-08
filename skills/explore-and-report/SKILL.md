---
name: explore-and-report
description: >-
  Finds problems nobody scripted, and reports them so they get fixed: charters, time-boxed sessions, notes, tours,
  investigation, isolating a failure, and clear bug reports. Use for "exploratory testing", "try to break this", "bug
  bash", "write a bug report", "reproduce this bug", "can't reproduce", or when an agent drives an app to look for
  problems. Catches aimless clicking, exploration without notes, reports without steps or impact, and stopping at the
  first symptom.
---

# explore-and-report: learn, design and test at the same time, then make it count

Scripted checks confirm what someone thought of. Exploration finds the rest. It is structured, not random.

## Reflexes

- **EX1. Go in with a charter:** *Explore **what**, with **which means**, to discover **what kind of problem**.* 60 to 90 minutes.
- **EX2. Take notes as you go:** what you tried, what you saw, what you wondered. Without notes it did not happen.
- **EX3. Follow surprise.** "That's odd" is the best signal there is. Change one thing and look again.
- **EX4. Vary.** Data, order, speed, user, device, network. Doing the same path again finds little.
- **EX5. When something breaks, do not stop at the symptom.** What else is wrong? How bad can it get? Where else?
- **EX6. Reproduce, then shrink:** fewest steps, smallest data, earliest version.
- **EX7. Report so that someone who was not there can act.** Title says what breaks and when. Impact before theory.
- **EX8. Separate what you saw from what you think.**
- **EX9. Debrief:** what did we learn, what is still dark, what next? New risks go back into the map.

## For agents that drive an app

1. Work to a charter and a time or step limit. Keep a log and a screenshot for each finding.
2. What you find is a **candidate** until it is reproduced from a clean start.
3. Never write assertions from what you observed. Observed is not expected.
4. Stay inside the test system and test accounts. No purchases, messages or deletions beyond it.
5. Say what you did not reach.

## Red flags

- "Tested the app, looks good."
- A bug titled "Cart broken".
- Forty low-value tickets from one bug bash and nobody asked which matter.
- "Cannot reproduce" after one try on a different version.

## Findings

`[explore-and-report · EX5 · MED] BUG-212 reports a wrong total after Back; the same step also keeps a removed coupon, so money is lost → raise impact`.

## Read when

| You are… | Read |
|---|---|
| Planning or running a session | `references/sessions.md` |
| Writing or reviewing a bug report | `references/bug-reports.md` |
| Stuck on reproducing or isolating | `references/investigating.md` |
| Asked for background | `../../wiki/exploration.md` |
