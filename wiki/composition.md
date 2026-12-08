# Composition: what is known

| Claim | Confidence | Source |
|---|---|---|
| If no input is left unspecified, parts that conform (in the ioco sense) make a whole that conforms | high: theorem | [S15] |
| Without that condition it fails in general | high: counterexample | [S16] |
| The assumptions can be weakened; the result is for two parts, repeated at each join | high: theorem | [S17] |
| Operads give a precise language for systems built from parts, separating structure from meaning | high: mathematics; medium: engineering value, shown in a few domains | [S18][S19][S20] |
| Checking through the top multiplies cases; checking parts and seams adds them | high: arithmetic; *enough* only if the seams carry everything | [S14] |
| Real disasters came through seams whose sides each passed | high | [S01][S40] |
| A reused part can fail when its new surroundings send inputs outside its old contract | high (Ariane 501; not re-read) | [S41] |
| Latency tails, atomicity, security and layout do not add up from parts | high | [S51] and arithmetic |

## What is new here, and what is not

**Not new:** contract tests, collaboration tests, verified fakes, metamorphic relations, bisection. Good testers do these.

**Ours:** putting them on one diagram so that (1) the list of obligations can be *generated*, (2) cases are checked across nested boundaries
before any test runs, and (3) the pattern of red and green points to a part, a seam, or something undrawn. We found no earlier work that does this
by name for UI and backend testing.

**Not shown:** that it finds more bugs, or finds them faster, than a good conventional suite. The examples are built to illustrate.
In our own example, units and one end-to-end test already detect four of five faults; the plan adds *where*. Real checks are not ideal.

**Attacked:** a separate reviewer found that the first version could report green on a red result, that two example rows were rigged, and that part
of the mathematics was wrong. What changed: `research/FINDINGS.md`.

## Where people will disagree

1. *"This is just integration testing."* Mostly. The difference is knowing which integrations you have not tested.
2. *"Drawing it is overhead."* For a small system, yes: use the four-row table in your head. It pays when several teams or agents
   own the parts.
3. *"The browser shares everything."* Exactly. The relations show where that hurts you.

## Use it

`skills/operadic-testing/SKILL.md` · the mathematics: `skills/operadic-testing/references/theory.md`
