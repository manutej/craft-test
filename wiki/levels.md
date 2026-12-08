# Levels and stand-ins: what is known

| Claim | Confidence | Source |
|---|---|---|
| No test has every good property; give one up only for something worth more | medium (a useful frame, not a measurement) | [S24] |
| Paths multiply across parts, so checking thoroughly through the top needs far too many tests | high (arithmetic) | [S14] |
| Contract tests check messages, not side effects | high (by definition, from the tool's authors) | [S27] |
| Prefer real neighbours, then fakes; use interaction checks sparingly | medium (Google's published practice) | [S48] |

## Where people disagree

1. **Pyramid, trophy, honeycomb.** Mostly a disagreement about what "unit" means and about different systems. Ask where your
   failures live.
2. **London and Detroit.** Mock the collaborators to drive design, or use real objects and check results. Both work in skilled
   hands. For suites that must last, results survive refactoring better. We lean to Detroit and keep mocks for true protocols.
3. **"Integrated tests are a scam."** Rainsberger's argument is against using them to check *basic correctness*; he later
   softened the title. It is not an argument for having none. See [composition](composition.md).
4. **In-memory databases.** Fast and nearly right. "Nearly" covers locking, collation, JSON, time zones and constraints. With
   containers the speed argument is weaker than it was.

## Use it

`skills/right-level/SKILL.md` · related: [composition](composition.md), [service](service.md)
