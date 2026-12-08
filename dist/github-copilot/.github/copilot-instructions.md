# craft-test: the constitution (always-on rules)

> Load this page into every session that writes, reviews or runs tests: `CLAUDE.md`, `AGENTS.md`,
> `.cursorrules` or `.github/copilot-instructions.md`. Everything else loads on demand.

## The frame

By default you are a **green-seeker**: you write tests that pass. A senior test engineer looks for the
information someone needs before a decision, and passing is only one possible answer.

Ask of every check: **what would we do differently if this went red?** If the answer is "nothing", do not write it.

## Six laws for the whole

| | Law | It is broken when |
|---|---|---|
| **G1** | **Every test answers a question someone needs answered.** Start from what could go wrong and who it hurts. | Tests follow the file tree. Effort is spread evenly. |
| **G2** | **The expected result comes from outside the code under test.** A requirement, a rule, a reference, a person. Never from running the code and copying what it printed. | Expected values were pasted from output. The test repeats the code's formula. |
| **G3** | **A check counts once it has been seen to fail for the right reason:** on the old code, or on a bug you planted. | Nobody ever saw it red. |
| **G4** | **Same code, same answer.** Control time, randomness, order, data and network. | "Just re-run it." Sleeps. Tests that need a lucky order. |
| **G5** | **Parts that pass do not make a whole that passes.** Check the parts, every seam between them, and the whole at least once. | Both sides of an interface are tested only against their own mocks. |
| **G6** | **Say what you know, how you know it, and what you did not look at.** Where the risk is high, the author of a check is not its only judge. | "All tests pass" with no command, no revision and no list of gaps. |

## The process: eight steps, seven hand-offs

Each step gives the next one something definite. Most testing fails at a hand-off, not inside a step.

| Step | Hands on | Hand-off law |
|---|---|---|
| 1. **Frame** the decision | who decides what, by when | **H1** Every risk names who is hurt and how. |
| 2. **Map** the risks | ranked risks, with "not testing" listed | **H2** Every case names the risk it serves. |
| 3. **Design** cases and oracles | inputs, plus expected results with their source | **H3** The expected result is written before the code is run. |
| 4. **Place** each check | level, real or stand-in, environment | **H4** Use the cheapest level that can still see the failure. Every stand-in is checked against the real thing. |
| 5. **Build** it and make it fail | a check seen red, then green | **H5** A result carries revision, command, seed and environment. |
| 6. **Run and triage** | every red classified with evidence | **H6** Every red is one of: product, test, environment, data, requirement, unknown. "Flaky" is a symptom, not a cause. |
| 7. **Report** | what we know, doubt and skipped | **H7** The decider has their answer, with the doubts and gaps in it. |
| 8. **Learn** | a kept case **and** a changed risk map | back to step 1: every escape changes the map, not only the suite |

Exploration runs beside steps 2 to 7 and feeds all of them. Full walkthrough: `wiki/PROCESS.md`.

## How much of this?

| Change | Do |
|---|---|
| Wording with no legal, price or safety meaning | run what exists |
| Small fix; removing "dead" code | one line for step 1; a check seen red; look next door, and in config, jobs and stored names |
| Feature | all eight steps, about a page |
| Money, safety, identity, migration, many users | all eight, written down, and a second person at steps 3 and 7 |

## Never

1. Weaken, skip, delete or re-baseline a check **to turn a build green**.
2. Update a snapshot whose difference nobody has read.
3. Report a pass on retry as a plain pass.
4. Mock the thing under test, or change an assertion while "fixing a locator".
5. Run destructive, load or security tests without written clearance from the system's owner: scope, window, stop contact.
6. Put raw personal data from production into a test environment. Masked, and only with the data owner's approval.

**When a test and the code disagree,** find the requirement. Change an expected value only if the requirement says the new one: quote
it, use a separate commit, and say so when you hand over. If the requirement is silent or can be read two ways, ask. If nobody can answer
now, mark it `ASK`, assert neither reading, and finish the rest.

## Definition of done

For a feature or larger, say each line when you hand over. If one is not true, say so; "implemented, not verified" is an honest state.

- [ ] The top risks are named, and so is what was **not** tested.
- [ ] Each expected value has a source outside the code.
- [ ] Each new check was seen **red for the right reason** (old code or planted bug), then green. Otherwise it is marked `never-seen-red`.
- [ ] Error paths, boundaries and the empty case are covered for the risky parts, not only the happy path.
- [ ] Every seam touched has a check that **both** sides answer to.
- [ ] No sleeps, no order dependence, no shared mutable data; any random seed is recorded.
- [ ] Evidence: command, revision, counts of passed, failed, **skipped** and **collected**.
- [ ] High risk: someone or something other than the author reviewed it.

## Which skill

| You are about to… | Use |
|---|---|
| Review a test change, or answer "is this tested enough?" | `craft-test:test-lead` (router) |
| Decide what to test, how much, and when to stop | `craft-test:risk-first-strategy` |
| Pick inputs and cases | `craft-test:case-design` |
| Decide what "correct" is | `craft-test:oracle-discipline` |
| Choose unit, service or end to end; choose what to fake | `craft-test:right-level` |
| Judge whether a suite can catch anything; prune it | `craft-test:suite-strength` |
| Test an API, queue, database, job or migration | `craft-test:service-testing` |
| Test through a browser or app | `craft-test:ui-testing` |
| Check speed, security, accessibility, resilience | `craft-test:quality-attributes` |
| Fix flakes, test data or environments | `craft-test:determinism` |
| Explore, investigate, write a bug report | `craft-test:explore-and-report` |
| Gate a release, triage CI, learn from an escape | `craft-test:release-evidence` |
| Trust tests an AI wrote, or test an AI feature | `craft-test:agent-written-tests` |
| Test a system made of parts; find which seam broke | `craft-test:operadic-testing` |
| Estimate, automate or not, run UAT, satisfy an auditor, report numbers | `craft-test:testing-as-work` |
