<div align="center">

<a href="https://craft-test-seven.vercel.app"><img src=".github/assets/hero.svg" alt="craft-test. All green. What got past you? A field of 57 failures: 42 get past a team with unit tests, mocks and a few end-to-end tests." width="100%"></a>

[![validate](https://github.com/manutej/craft-test/actions/workflows/validate.yml/badge.svg)](https://github.com/manutej/craft-test/actions/workflows/validate.yml)
![license](https://img.shields.io/badge/license-MIT-3FB950?style=flat-square&labelColor=0D1117)

**[Try it on your own suite](https://craft-test-seven.vercel.app)** · [Full atlas](https://craft-test-seven.vercel.app/atlas/index.html) · [Install](#install) · [Test engineer? Review it](https://craft-test-seven.vercel.app/review/index.html)

</div>

# craft-test

**Make an AI agent, or a hurried human, test like the senior test engineer who will be asked "how did this get out?"**

[craft](https://github.com/manutej/craft) guards how code is written. craft-test guards how it is tested. It is for test engineers and
SDETs first, and for developers and agents who write tests.

## What gets past your tests?

Ask the map. A team with unit tests, mocks and a few end-to-end journeys:

```
$ node scripts/atlas.mjs gaps --have unit,mocked,journeys

seen 5 · only with luck 10 · gets past you 42
  !!! Someone reads or changes what is not theirs
  !!! The same message arrives twice or out of order
  !!! The new version reached only some machines
  !!! The backup cannot be restored
  …
Best next additions: harm newly seen for the effort
```

57 failures, 54 techniques, and for each pair: sees it, may meet it, or **is blind to it**. The map obeys ten laws a script checks, and is measured
against ISTQB, SWEBOK, ISO 25010, HTSM and OWASP. **[See it as a picture](https://craft-test-seven.vercel.app/atlas/index.html)**, or open `docs/atlas/index.html` offline.
Its judgements are open to argument: [how it was researched](research/README.md), and
[what we got wrong](research/FINDINGS.md).

## The six laws

1. Every test answers a question someone needs answered.
2. The expected result comes from outside the code under test.
3. A check counts once it has been seen to fail for the right reason.
4. Same code, same answer.
5. Parts that pass do not make a whole that passes.
6. Say what you know, how you know it, and what you did not look at.

They sit on top of an eight-step process with a definite hand-off between steps: [RULES.md](RULES.md), one page. In Claude Code a session hook
loads it; elsewhere you copy it.
[The process in full](wiki/PROCESS.md).

## Use it

| | |
|---|---|
| `/test-plan <story>` | one page: risks, cases with sourced expected values, levels, what you will not test |
| `/test-review [PR, folder]` | one worst-first list; each finding names the bug that would get through |
| or just ask | "is this tested enough?", "this test is flaky", "can we ship?" |

## The skills

| Skill | For |
|---|---|
| [test-lead](skills/test-lead/SKILL.md) | the router: picks the few that apply, gives one verdict |
| [risk-first-strategy](skills/risk-first-strategy/SKILL.md) | what to test, how much, when to stop |
| [case-design](skills/case-design/SKILL.md) | choosing inputs on purpose |
| [oracle-discipline](skills/oracle-discipline/SKILL.md) | what "correct" means, and who says so |
| [right-level](skills/right-level/SKILL.md) | unit, service or end to end; what to fake |
| [suite-strength](skills/suite-strength/SKILL.md) | can these tests catch anything? |
| [service-testing](skills/service-testing/SKILL.md) | APIs, queues, jobs, data, migrations |
| [ui-testing](skills/ui-testing/SKILL.md) | browser and mobile |
| [quality-attributes](skills/quality-attributes/SKILL.md) | speed, security, accessibility, resilience, locale |
| [determinism](skills/determinism/SKILL.md) | flakes, data, environments |
| [explore-and-report](skills/explore-and-report/SKILL.md) | exploration, investigation, bug reports |
| [release-evidence](skills/release-evidence/SKILL.md) | gates, triage, shipping, escapes |
| [agent-written-tests](skills/agent-written-tests/SKILL.md) | keeping AI-written tests honest; testing AI features |
| [operadic-testing](skills/operadic-testing/SKILL.md) | systems made of parts: what to test where, and which seam broke |
| [testing-as-work](skills/testing-as-work/SKILL.md) | estimates, automation choices, UAT, audits, metrics, upgrades, people |

Everything is nested: rules → skill → playbook → evidence → source. [The map](wiki/MAP.md) shows all of it.

## Operadic testing in one example

An order service with five planted faults. `node skills/operadic-testing/examples/backend/run.mjs`:

```
fault      units  one e2e  the plan points at
none       green  green    nothing
box        RED    RED      box:orders/pricing
glue       RED    RED      box:orders/checkout  (and 2 seams through it)
seam       green  RED      seam:orders:checkout.amount>payments.amount
undrawn    green  RED      whole:orders
stand-in   green  green    stand-in:orders:fakeInventory~inventory
```

Units and one end-to-end test already detect four of the five. The plan says **where**. [What is and is not established](wiki/composition.md).

## Install

**Claude Code**

```
/plugin marketplace add manutej/craft-test
/plugin install craft-test@craft-test
```

**GitHub Copilot CLI**

```
copilot plugin marketplace add manutej/craft-test
copilot plugin install craft-test@craft-test
```

**GitHub Copilot in VS Code:** turn on `chat.plugins.enabled`, run **Chat: Install Plugin from Source** from the Command Palette, and enter
`https://github.com/manutej/craft-test`.

**GitHub Copilot for everyone on a repository,** cloud agent included: commit this as `.github/copilot/settings.json`, merged with what is there.

```json
{
  "extraKnownMarketplaces": {
    "craft-test": { "source": { "source": "github", "repo": "manutej/craft-test" } }
  },
  "enabledPlugins": { "craft-test@craft-test": true }
}
```

**GitHub Copilot without plugins** (JetBrains, code review, or plugins switched off by your organisation): copy `dist/github-copilot/.github/`
into your repository. It holds the rules, short versions of the skills, and two prompts. If you have no `.github` folder yet:
`npx degit manutej/craft-test/dist/github-copilot/.github .github`

In Copilot the skills load when they are needed, but the one-page rules may not load at the start of a session as they do in Claude Code. To keep them
always on, also add `RULES.md` to the repository's `.github/copilot-instructions.md`.

The CLI install was run with Copilot CLI 1.0.122 on 8 December 2026: 15 skills and both commands load. The VS Code and repository-wide steps follow
GitHub's and Microsoft's documentation and have not been run by us.

**Cursor:** copy `dist/cursor/craft-test.mdc` to `.cursor/rules/`.

**Anything else:** put `RULES.md` in `AGENTS.md` or the tool's rules file. The nested pages load only where the plugin is installed.

## With agentic-test-harness

They fit together and neither needs the other. craft-test supplies judgement: which risks, which cases, which expected values.
[agentic-test-harness](https://github.com/manutej/agentic-test-harness) supplies the gate: signed claims, recorded evidence, a verdict no
model can talk its way past.

## Does it work?

Eight AI reviewers looked for 16 planted test defects: 15.5 found on average without the plugin, 15.75 with it. **No real difference**; the task was
too easy to tell. Whether it helps people plan and write better tests is not measured yet. No human test engineer has reviewed the map.
[Full results](evals/README.md).

## Work on it

Start with [CONTRIBUTING.md](CONTRIBUTING.md). `npm run check` runs the lint, the map's laws, the port check and the tests (Node 18+, nothing to install). `npm run mutate` plants 35 bugs in the
checker and expects all of them to be caught. Edit `RULES.md` and `skills/`, then
`npm run ports`. [How pages are made and kept](wiki/METHOD.md). [How it was evaluated](evals/README.md).

The website lives in `site/` and reads the same map: `cd site && npm ci && npm run dev`.

MIT. Built by [CETI](https://cetiai.co), Center for Educational Technology Innovations.
