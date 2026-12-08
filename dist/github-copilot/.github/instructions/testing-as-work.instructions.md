---
applyTo: '**/*test*,**/*Test*,**/*spec*,**/tests/**,**/e2e/**,**/__tests__/**'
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

