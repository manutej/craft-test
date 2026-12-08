# Case design: what is known

| Claim | Confidence | Source |
|---|---|---|
| Most observed failures depend on one or two factors, fewer on three or more, nearly all on six or fewer | high for the domains studied (NIST, several kinds of software) | [S12] |
| So all-pairs is a good start and not a guarantee; NIST says plainly that pairs are not enough | high | [S12] |
| Boundaries attract faults | high (long practice, many studies) | |
| Generated inputs with shrinking find cases people do not write | medium to high | [S45] |

## Where people disagree

1. **Pairwise.** It only helps if the factors and values were well chosen. A perfect array over the wrong factors finds
   nothing. Choosing them is the skilled part.
2. **Random or designed.** Random testing is cheap and unbiased by your assumptions, and weak at rare values. Designed cases
   are the reverse. Use both: design the known edges, generate the rest.
3. **How many examples.** There is no number. Stop when a new case would fail for no new reason (CD8).

## Limits

A property is only as good as its generator. A relation misses any bug that keeps the relation true. See
`skills/case-design/references/properties.md`.

## Use it

`skills/case-design/SKILL.md` · related: [oracles](oracles.md)
