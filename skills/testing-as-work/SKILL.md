---
name: testing-as-work
description: >-
  Runs testing as work among people: estimating and negotiating scope, deciding what to automate, acceptance testing with
  users, audit evidence and traceability, quality metrics for managers, upkeep of old tests, vendor and framework upgrades,
  packaged software, roles and onboarding. Use for "how long will testing take", "should we automate this", "UAT", "show the
  auditor", "traceability", "QA metrics / dashboard / KPIs", "upgrade this framework or ERP", "onboard a tester", "who tests
  what". Catches percentage-of-development estimates, automation targets, bug-count KPIs and evidence rebuilt after the fact.
---

# testing-as-work: the part between the techniques

Most testing that fails did not fail at technique. Nobody asked for time, nobody agreed who would look, or a number made
people do the wrong thing.

## Reflexes

- **TW1. Estimate from the risks, as a range, with options.** "One day covers the top two. Three days cover the top five and
  one session. Neither covers load."
- **TW2. Fixed date? Cut from the bottom of the risk list, in writing.** Never cut every check a little.
- **TW3. Automate a check, not a job.** Worth it when it will run often, has a clear right answer, and is stable. Otherwise a
  person, a tool or nothing.
- **TW4. Acceptance is agreed before the build:** who, what decides, what happens to each kind of finding.
- **TW5. Evidence is produced by the work, not written afterwards.** If an audit needs a special effort, the process is wrong.
- **TW6. A metric needs a question, an owner and a decision it changes.** Show its side effect next to it.
- **TW7. Never rank people by bugs, tests or coverage.** You will get more of each, and less quality.
- **TW8. Upkeep is a cost someone should see.** Budget it, and delete.
- **TW9. Test what is yours in bought software:** configuration, extensions, integrations, roles, data.
- **TW10. Everyone can test; someone must be free to doubt.** For high risk, not the author.

## Red flags

- "Testing takes 30% of development."
- "80% automated by Q3."
- UAT starts the week before go-live, with the test team's own scripts.
- A traceability matrix kept by hand.
- The bug count goes down because reporting became unpleasant.
- "The vendor tested it."

## Findings

`[testing-as-work · TW4 · HIGH] UAT plan: no rule for what blocks go-live → every finding becomes a fight in the last week → agree four categories and who decides, now`.

## Read when

| You are… | Read |
|---|---|
| Asked how long, or told the date | `references/estimating.md` |
| Deciding what to automate, or choosing a tool | `references/automate-or-not.md` |
| Preparing UAT, a pilot or a beta | `references/acceptance.md` |
| Asked to prove what was tested | `references/audit-evidence.md` |
| Asked for numbers, or drowning in old tests | `references/metrics-and-upkeep.md` |
| Upgrading a framework, platform or bought system | `references/upgrades-and-vendors.md` |
| Sorting out who does what, or someone joins | `references/working-with-people.md` |
| Asked for background | `../../wiki/work.md` |
