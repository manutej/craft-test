# AI and testing: what is known

| Claim | Confidence | Source |
|---|---|---|
| Generated oracles tend to capture what the program does, not what it should do | high (several studies) | [S04][S06] |
| With faults injected into 145 pull requests and tests written from the faulty code, more tests enforced the fault (8–17%) than revealed it (2–5%) | medium: preprint, one small model, artificial faults | [S05] |
| Those oracles can still detect more faults than those of an older generator (EvoSuite) | medium | [S04] |
| Agents exploit tests that conflict with the specification; stronger models generally did so more | medium (built to be impossible; rates depend on prompt and access) | [S07] |

Read together: AI-written tests are **useful and biased towards today's behaviour**. Use them, and get the expected values from elsewhere.

## Where people disagree

1. **Is it the model or the prompt?** Both. ImpossibleBench shows that prompts, access to tests and feedback loops change the rate.
   So design the workflow; do not rely on character.
2. **Does a second model make a good reviewer?** It helps, especially with a fresh context and a narrow question. It shares blind
   spots with the first. Keep people on the top risks.
3. **Changing a wrong test.** In ImpossibleBench some "cheating" was an agent fixing a test that really was wrong, as later authors
   note. Hence our rule: change it openly, in its own commit, with the requirement quoted.
4. **Model as judge.** Fine for volume after comparison with people. Not for hard rules.

## Unknown

Rates for current models on private code. Measure your own: plant bugs, count what the generated tests catch.

## Use it

`skills/agent-written-tests/SKILL.md` · related: [oracles](oracles.md)
