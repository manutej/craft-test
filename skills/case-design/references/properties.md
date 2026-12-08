# Properties and metamorphic relations

**Read when** there are too many inputs to list, or no one can say the right answer for a given input.

A **property** holds for every valid input. A **metamorphic relation** says how the output must change when the input
changes in a known way. Neither needs an expected value.

## Find one in five minutes

| Pattern | Ask | Example |
|---|---|---|
| **Round trip** | Can I undo it? | parse(print(x)) = x |
| **Conserved** | What must never change? | total money before = total after a transfer |
| **Twice is once** | May it run again safely? | dedupe(dedupe(x)) = dedupe(x); a retried request charges once |
| **Order does not matter** | Can I shuffle? | same cart total in any order |
| **Bigger in, bigger out** | Which way must it move? | more items never cost less, unless a discount starts here: say so |
| **Narrower** | Does a filter only remove? | results(shoes, red) ⊆ results(shoes) |
| **Same by another road** | Is there a slow, obvious way? | fast sort = simple sort; new version = old version |
| **Always legal** | What is never allowed? | balance ≥ 0; no booking overlaps another |
| **Split and join** | Does doing it in pieces agree? | revenue(Jan) + revenue(Feb) = revenue(Jan–Feb). Sums only: not distinct users, averages or percentiles |

Search, pricing, ranking, reports, imports and machine-learning output nearly always have at least two.

## Make it bite

1. **State it without copying the code.** `total == sum(price × qty)` inside a test of a function that does exactly that
   proves nothing.
2. **Check what the generator makes.** Print or classify 100 samples. If 98 are empty lists, the property is asleep.
3. **Build valid inputs; do not filter random ones.** Filtering throws away the rare cases you wanted.
4. **Plant a bug** and watch the property fail. Relations can miss bugs that keep the relation true: *if every price is
   doubled, order still does not matter.* Use two or three relations, plus one worked example.
5. **Record the seed.** Keep each shrunk failure as a plain example test.

## Stateful systems

Generate sequences of commands. Keep a tiny model beside the real system (a map, a counter). After every command, compare.
This finds the "add, remove, add, undo" bugs nobody writes by hand.

**Deeper:** `../../oracle-discipline/references/oracle-catalogue.md`, `../../../wiki/design.md`.
