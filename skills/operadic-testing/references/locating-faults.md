# Finding which part broke

**Read when** something is red and it could be any of several parts.

## Read the pattern

| Parts | Seams | Whole | It is probably |
|---|---|---|---|
| one red | green | red | **that part** |
| green | one red | red | **that seam**: each side is right by its own reading |
| green | green | red | **something undrawn**: shared state, glue code, config; or a case no check tries; or promises that do not add up |
| one red | any | green | **masked**: the whole's check never reaches it, or something hides it. Still a fault. |
| green | green | green, users complain | the plan lacks the case, or the requirement is wrong |
| not run | any | red | **unknown**. Run the missing checks before guessing. |

`optest locate` applies this table bottom-up and fails closed: a check that did not run never counts as a pass.

## When there is no check for a part yet

Bisect the composition instead of reading code.

1. Cut the system at a wire near the middle. Feed the downstream half a **known good** value captured from a working run.
2. Downstream fails: the fault is downstream. Downstream passes: the fault is upstream **or at this cut**. Compare the live value with the known
   good one, and ask both sides what it means. (Cents and units: both halves are right by their own reading.)
3. Repeat on the bad half. Seven parts take about three cuts.
4. Keep the last cut as a permanent seam check.

## When it is undrawn

Try these in order; each rules out one kind.

1. Run each part in a fresh process. Passes now? Shared memory: singleton, module cache, static field.
2. Swap the order of two siblings. Changes? Order is an input.
3. Run them one at a time, not at once. Passes now? A race, a lock or a pool limit.
4. Freeze the clock. Passes now? Timing or expiry.
5. Give each its own database, schema, port, temp folder. Passes now? Shared storage.
6. Compare the environment and config each part really sees. Print them; do not assume.
7. Browser: remove global styles, then scripts, one file at a time.

Then choose: **remove** the coupling, or **draw** it as a wire with a type and a check. Leaving it undrawn means finding
it again.

## Limits

- Several faults at once: the report lists each red part, but a fault can hide another. Fix, rerun, repeat.
- The answer is only as fine as the plan. A box with no inside is "somewhere in here".
- A wrong check at a seam points at the wrong seam. Plant a fault once to prove each seam check can go red.
