# Techniques, worked

**Read when** you know the shape and want the steps. One running rule: *orders of 100 or more get 10% off; members
always get 10%; discounts do not add up; maximum order 10,000.*

## Classes and boundaries

1. List classes, valid and not: under 100 · 100 to 10,000 · over 10,000 · zero · negative · not a number · missing.
2. Mark each edge and take three values: **99.99, 100, 100.01** and **9,999.99, 10,000, 10,000.01**. Plus 0 and −0.01.
3. Look for **hidden** edges: integer size, page size, field length, rounding at half a cent, timeouts, the batch limit.

## Decision table

| | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| member | no | no | yes | yes |
| total ≥ 100 | no | yes | no | yes |
| **discount** | 0 | 10 | 10 | **10, not 20** |

Full table first, then merge columns only where the outcome truly does not depend on the condition. R4 is where the bug is.
If you cannot fill a cell, you have found a missing requirement.

## State model

1. Draw states and events: `draft → placed → paid → shipped → delivered`, plus `cancel`, `refund`.
2. Make the grid of **every state × every event**. Fill each cell: next state, or refused.
3. Cover every arrow once, then the refused cells that would hurt: pay a cancelled order, cancel a shipped one.
4. Add the same event twice, and two events at once.

## Combinations

1. List factors and values: browser (3), language (4), payment (5), role (3), flag (2) = 360 combinations.
2. Generate all **pairs** with a tool: typically around 20 rows. Remove impossible rows through constraints, not by hand.
3. Go to **3-way** for the part where failure is expensive. NIST's studies found most failures need one or two factors,
   but not all: nearly all needed six or fewer [S12].
4. Add by hand the combinations your customers really use most.

## Sequences and scenarios

Write a short story with a person and a motive: *Rosa starts an order on the bus, loses signal, finishes at home, and
her card was replaced meanwhile.* One story crosses several states, devices and times.

## From the structure of the code

After the cases from the rules, run coverage and **read what never ran**. Statement coverage shows dead spots; branch coverage shows the missing
`else`. For each gap ask: missing case, dead code, or a path that cannot happen? For tricky variables follow the data: every place it is set, to
every place it is used, especially after an error. Do not write a case only to colour a line green.

## Exploding or thin?

| Problem | Do |
|---|---|
| Too many cases | Ask which failures each one adds. Move detail to a lower level. Use pairs. |
| Too few ideas | `nasty-values.md`, then `../../risk-first-strategy/references/risk-prompts.md` |

**Deeper:** `properties.md`, `../../../wiki/design.md`.
