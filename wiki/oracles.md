# Oracles: what is known

| Claim | Confidence | Source |
|---|---|---|
| Deciding whether output is right is a bottleneck of automated testing, separate from choosing inputs | high | [S42] |
| Tests generated from code tend to assert what the code does | high (several studies since 2024) | [S04][S05][S06] |
| Faults injected into 145 pull requests (SciPy, Qiskit, pandas), tests then generated from the faulty code: 8–17% enforced the fault, 2–5% revealed it | medium: one preprint, one small model, artificial faults | [S05] |
| Showing the model the buggy code makes this worse | medium | [S06] |
| More and better assertions go with better fault detection | medium | [S09] |

The practical conclusion is one sentence: **get the expected value from somewhere other than the code.**

## Where people disagree

1. **Snapshots.** Some teams rely on them, others ban them. The evidence is mostly experience. What separates good from bad
   use is whether a person reads the difference.
2. **Characterisation tests.** They are exactly "expected = what it does now". Feathers recommends them for legacy code
   before a change [S46], and we agree, *labelled as such*. The harm comes when they are later read as requirements.
3. **Can a model infer intent from names and docs?** Partly, and it is improving. Useful for proposing, not for deciding.

## Unknown

How these rates look for real bugs, for business software, and for larger models. Our own small trial with models that *had* the requirement
found no such problem (`evals/README.md`), which fits: the cure is the requirement.

## Use it

`skills/oracle-discipline/SKILL.md` · related: [ai-and-testing](ai-and-testing.md), [design](design.md)
