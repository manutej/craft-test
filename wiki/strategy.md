# Strategy: what is known

| Claim | Confidence | Source |
|---|---|---|
| Error handling is under-tested and expensive: in 198 failures of five distributed data systems, 92% of the catastrophic ones came from wrong handling of errors the software had signalled | medium (one study, one kind of system) | [S13] |
| Most of those failures could be reproduced by a unit test, and almost all with three nodes or fewer | medium | [S13] |
| Structured prompts (project, product, quality criteria, techniques) widen what testers consider | low to medium: long practice, little controlled evidence | [S22] |
| Complete testing is impossible | high (the input space is too large; widely accepted) | |

## Where people disagree

1. **Risk scores.** Multiplying 1–5 guesses looks precise and is not. We keep only the *order*, from forced choices.
2. **Test plans.** Standards such as ISO/IEC/IEEE 29119 favour documented plans; the context-driven school prefers a short,
   changing strategy. We take the second for most work and the first where a regulator or contract asks.
3. **Who tests.** Developers, testers or both. The laws here do not depend on it, with one exception: for high-risk work the
   author of a check is not its only judge (G6).

## Unknown

How much risk ranking really moves bugs found per hour. We found no strong study to cite.

## Use it

`skills/risk-first-strategy/SKILL.md` · prompts in `skills/risk-first-strategy/references/risk-prompts.md` · [process](PROCESS.md)
