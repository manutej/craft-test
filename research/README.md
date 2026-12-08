# How the space was researched

Start here to judge whether this plugin understands testing before you trust what it tells you to do.

| Open | To see |
|---|---|
| [`contract.json`](contract.json) | the types, relations and ten laws, fixed before the content |
| [`domain.json`](domain.json) | the map: 57 failures, 54 techniques, and which technique sees, may meet, or is **blind to** which failure |
| [`yardsticks.json`](yardsticks.json) | 231 headings from five outside sources, each placed on the map or excluded with a reason |
| [`FINDINGS.md`](FINDINGS.md) | what we believed at first, what turned out to be wrong, and what changed |
| [`../wiki/SOURCES.md`](../wiki/SOURCES.md) | every source, and how it was checked |

```
node scripts/atlas.mjs check                               the ten laws
node scripts/atlas.mjs gaps --have unit,mocked,journeys    what gets past those techniques, and what to add next
node scripts/atlas.mjs why meaning                         who sees this failure, and who is blind to it
```

## The question

> What can go wrong with software, who or what can see it, what is blind to it, and how does that reach a decision?

## The shape

```
Trap ──hides──▶ Failure ──livesAt──▶ Place ◀──reaches── Setting
  │               ▲  ▲                                     ▲
  │          sees │  │ blindTo                              │ runsIn
  └──brokenBy──▶ Technique ─────────────────────────────────┘
                  │     └──judgedBy──▶ Oracle
                  └──leaves──▶ Evidence ──informs──▶ Decision
```

The square on the right is the strictest law (M3). If a technique claims to see a failure, the place where the technique *runs* must be able to
reach the place where the failure *lives*. A unit test cannot see a server that missed the deploy, however good it is. When we first ran this
law it refused eight of our own claims.

## The pipeline

1. **Contract.** Types, relations and laws.
2. **Yardsticks.** ISTQB Foundation v4, SWEBOK v4 chapter 5, ISO/IEC 25010:2023, the Heuristic Test Strategy Model, OWASP WSTG. Chosen because they
   disagree with each other: a syllabus, an engineering reference, a standard, a practitioner's model, a security guide.
3. **Map.** Filled from the sources and from practice, until M1 to M9 hold.
4. **Pages.** Written from the map. M10 ties each playbook to it.
5. **Attack.** Reviewers who wrote none of it. Findings kept in the open.

## Honest limits

- The sight lines are **judgements**, written by an AI from practice and the sources, then attacked by another. Nobody has measured them. They are
  in one file so that you can argue with a line and change it.
- Headings show *breadth*. A heading that is placed is not thereby covered deeply.
- The order was not ideal: a first version of the skills came before this contract. The map then found a missing discipline and nine single points
  of defence, and the skills were reworked.
- No human test engineer has reviewed it yet. [The interview](../evals/INTERVIEW.md) is how one can.
