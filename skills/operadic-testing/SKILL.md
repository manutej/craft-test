---
name: operadic-testing
description: >-
  Tests a system by how it is composed: every part, every seam between parts, every whole, and every stand-in, then
  locates which one broke. Use when a system has several parts (services, modules, UI components, agents, pipeline
  stages) and you need to decide what to test where; when all unit tests pass but the product fails; when a failure
  could be in any of several parts; when mocks may have drifted; when replacing too many end-to-end tests; or for
  component-in-page UI bugs (style leaks, overlays, duplicate ids). Triggers: "operadic decomposition", "which seam
  broke", "test this composition", "reduce our e2e suite", "contract test plan", "works alone but not together".
  Includes a checker, optest. Not for a single function with no collaborators.
---

# operadic-testing: test the parts, the seams and the whole

A system is boxes inside boxes, joined by wires. The picture tells you what needs testing and, on failure, where to look.

**The idea to keep: when a whole fails while every drawn part and seam passes, the cause is something you did not draw or did not try.**
Shared state, call order, global CSS, a config value, glue code, a case nobody listed. Find it, then remove it, or draw it and test it.

## Five obligations

| | Ask | Typical check |
|---|---|---|
| **Box** | Does this part keep its promise? | unit or component test |
| **Seam** | Can the receiver handle *everything* the sender can send, with the same meaning? | contract test, shared schema, one real value pushed across |
| **Whole** | Does the group do what the group promises? | a few real runs at that level |
| **Stand-in** | Does the fake answer like the real one? Outside services count. | one suite run against both |
| **Only the whole** | What can no part promise? Atomicity, tail latency, focus. | a check on the group, or a named person who accepts the gap |

## Reflexes

- **OP1. Draw before you test.** Boxes, ports, wires. Two or three levels deep is enough. Glue code, queues and networks are boxes too.
- **OP2. Types carry meaning.** `money.cents`, not `number`. `time.utc`, not `string`. Most seam bugs are two right
  answers to different questions.
- **OP3. List every case that can cross a wire,** including empty, error, late, duplicate and out of order. An
  unlisted case is where "parts pass, so the whole passes" stops being true [S15][S16]. Check it again at each box that has parts: what its
  outside promises, its inside must handle.
- **OP4. The seam check belongs to both sides.** A mock written by the consumer alone is a belief, not evidence.
- **OP5. Every whole keeps at least one real check,** and lists what only the whole can show.
- **OP6. On failure, go down, not around.** Smallest failing thing first.
- **OP7. Two runs that should agree are a test.** See the five relations.

## Five relations you can run without knowing the right answer

| Relation | Do this | Must not change | A difference often means |
|---|---|---|---|
| **Substitution** | swap a part for another that keeps the contract: fake and real, v1 and v2, alone and in the page | the result the whole shows | a promise nobody wrote down |
| **Grouping** | join A+B then C; join B+C then A | the verdict | setup or config leaking between groups |
| **Independence** | run siblings that do not compete for anything in another order, or at once | each one's result | shared state |
| **Identity** | insert a layer that claims to do nothing: proxy, gateway, wrapper `div` | everything observable | the layer does something |
| **Relabel** | reorder items, rename ids | content moves with its item | something is keyed by position |

A difference says that one assumption is false: the parts keep their contracts, the contracts are complete, results are repeatable, or
everything travels along the drawn wires. Find out which. If the coupling is intended, draw it as a wire.

## Do it

1. Write `plan.json` (format: `references/plan-format.md`). Start from `examples/signup-plan.json`: form, gateway, service with a database,
   queue, mailer.
2. `node scripts/optest.mjs check plan.json`: meaning mismatches, unhandled cases, cases lost at a box's edge, missing checks, before any test
   runs.
3. `node scripts/optest.mjs plan plan.json`: what to write, cheapest first.
4. Write the checks in the team's own framework. Name them as in the plan.
5. On a red build, map check names to `pass`, `fail` or `skip` and run
   `node scripts/optest.mjs locate plan.json results.json`.

No Node? Draw the boxes, make the five-row table by hand, and follow the same steps.

## Red flags

- Consumer mocked in the provider's tests **and** provider mocked in the consumer's, with nothing between.
- A port typed `string`, `number`, `json` or `any`.
- "Green in isolation" used as the argument for shipping.
- Deleting every end-to-end test because the contracts pass. See OP5.

## What this does not give you

Some things do not add up from parts: tail latency, atomicity, deadlock, information leaks, layout, focus order, ease of
use: `references/what-does-not-compose.md`. And agreement is not correctness: every part can implement the wrong requirement.

## Findings

Tag as `[operadic-testing · OP4 · HIGH] orders → payments: …`. `locate` reports `box`, `seam`, `stand-in`,
`only-whole`, `undrawn`, `masked` (something below is red but this whole is green) or `unknown` (not enough was run).

## Read when

| You are… | Read |
|---|---|
| Writing or fixing a plan file | `references/plan-format.md` |
| Testing services, queues, databases | `references/backend.md` |
| Testing components, pages, design systems | `references/ui.md` |
| Holding a red whole and green parts | `references/locating-faults.md` |
| Deciding which end-to-end tests to keep | `references/what-does-not-compose.md` |
| Asked for the mathematics or the evidence | `references/theory.md`, then `../../wiki/composition.md` |
| Wanting something that runs | `examples/backend/run.mjs`, `examples/ui/run.mjs` |
