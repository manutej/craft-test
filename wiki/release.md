# Release evidence: what is known

| Claim | Confidence | Source |
|---|---|---|
| Gates can pass on checks that never ran | high that it happens (a published case report); frequency unknown | [S31] |
| When most reds are noise, people stop reading them | medium | [S02] |
| A staged rollout limits harm from what testing missed; CrowdStrike listed more deployment layers among its changes | high | [S01] |

## Where people disagree

1. **Sign-off by testers.** It feels responsible, and it moves the decision to people who do not own the risk. We say: testers
   inform, owners decide. Regulated products may require a formal signature; then say exactly what it attests.
2. **Test in production.** With flags, canaries and marked accounts it is normal practice. Without them it is just releasing.
3. **Blocking or advisory gates.** Block on what is reliable and matters. A blocking flaky gate teaches people to bypass gates.
4. **Error budgets.** Good where reliability can be measured and leadership respects them. Not for harms that must never happen once.

## A caution about numbers

You will meet claims such as "prose rules get 25–40% compliance, gates get 95%". We could not trace them to a study, so they are not
used here. The direction is plausible: things that block are followed more than things that advise.

## Use it

`skills/release-evidence/SKILL.md` · related: [process](PROCESS.md), [determinism](determinism.md)
