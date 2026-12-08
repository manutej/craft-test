# Moving tests down from end to end

**Read when** the end-to-end suite is slow, flaky or huge.

1. **List what each test is the only one to catch.** Use history: which real bugs did it find?
2. **Sort each into one of four piles:**

| Pile | Sign | Do |
|---|---|---|
| Journey | breaks = business stops | keep, at most a dozen or so |
| Variation | same path, other data | move the difference to unit or component |
| Seam | mostly proves two services agree | replace with a contract or seam check |
| Nothing | serves no listed risk, or lower checks catch everything only it would catch | delete |

3. **For each one moved:** write the lower check, plant the fault, see it go red, *then* delete the upper one. In that order.
   A clean history is not a reason to delete: a permission or restore check may never have failed and still matter most. If a requirement
   or control points to the test, ask its owner.
4. **Add up what only the whole can show** (`../../operadic-testing/references/what-does-not-compose.md`) and make sure
   the remaining tests cover it.
5. **Watch for a month.** If something gets past you, ask which pile was wrong.

Tell the team what confidence they are trading: *"We lose 40 browser tests. Discount rules are now checked in two
seconds by 60 unit cases. We keep 9 journeys. The risk we accept is X."*

## Do not move down

Login and session handling, payment through the real provider's test mode, anything that depends on deployment
configuration, the first journey of a new user.

**Deeper:** `../../../wiki/levels.md`.
