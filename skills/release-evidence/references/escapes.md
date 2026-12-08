# Learning from an escape

**Read when** a bug reached users. The question is not "who missed it?" but "which hole did it come through?"

## Find the hole

Walk the eight steps and stop at the first *no*.

| | Question | If no, change |
|---|---|---|
| 1 | Had anyone named this decision or promise? | refinement questions |
| 2 | Was this failure on the risk map? | the map, and the prompt that would have raised it |
| 3 | Was there a case for it? | case design |
| 3 | Was the expected result right? | oracle source |
| 4 | Could that level see it? | level, seam or stand-in |
| 5 | Could the check fail? | strengthen it; see it red |
| 6 | Did it go red, and was it waved off? | triage, flakes, trust |
| 7 | Was it reported and accepted? | nothing: a risk was taken. Was the size estimated well? |

## Write it small

```
E-031  2026-11-19  Charged for an item removed in another tab
Hole     step 2: nobody had "two tabs" on the map
Check    seam: charge equals order at the moment of payment (seen red on a81d0c2)
Same hole   address change and coupon removal during payment → both tried, one more bug
Map      added "changed elsewhere meanwhile" to all money flows
Removed  cart_multi_tab_e2e, which checked only that the page loads
```

Keep these in one file in the repository, newest first: `ESCAPES.md`. Read it when you plan (step 2). After about ten
entries, count the holes; the largest number is your next improvement.

## Traps

- "Add a regression test", and nothing else.
- "Be more careful."
- A new gate for everyone because of one bug. Ask what it costs on every merge.
- Only looking at the big ones. Small escapes come through the same holes more often.

**Deeper:** `../../../wiki/PROCESS.md`, `../../../wiki/release.md`.
