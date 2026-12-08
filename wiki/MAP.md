# Map of the space

How the plugin discloses itself. Stop as soon as you have enough.

| Layer | What | Length | Loaded |
|---|---|---|---|
| 0 | [`RULES.md`](../RULES.md): six laws, eight steps | one page | always |
| 1 | `skills/*/SKILL.md`: reflexes, red flags, findings | one or two pages | when the task matches |
| 2 | `skills/*/references/*.md`: how to do it | one page each | when the skill's "Read when" table says so |
| 3 | `wiki/*.md`: what is known, how surely, who disagrees | one page each | when someone asks why |
| 4 | [`SOURCES.md`](SOURCES.md): where each number comes from | table | when someone asks "says who?" |

The map of the *domain* (failures, techniques, what is blind to what) is `research/domain.json`, checked by ten laws and measured against five
outside syllabuses: [how it was researched](../research/README.md).

## Fifteen places, grouped by the question they answer

| Question | Skill | Playbooks | Evidence |
|---|---|---|---|
| **What should we look at?** | risk-first-strategy | before-code · risk-prompts · testability · regression-scope | [strategy](strategy.md) |
| | testing-as-work | estimating · automate-or-not · acceptance · audit-evidence · metrics-and-upkeep · upgrades-and-vendors · working-with-people | [work](work.md) |
| | case-design | techniques · properties · nasty-values | [design](design.md) |
| **What is correct?** | oracle-discipline | oracle-catalogue · approved-outputs | [oracles](oracles.md) |
| **Where do we check it?** | right-level | stand-ins · moving-tests-down | [levels](levels.md) |
| | operadic-testing | plan-format · backend · ui · locating-faults · what-does-not-compose · theory | [composition](composition.md) |
| **How, for this kind of system?** | service-testing | api · async-and-concurrency · data-and-migrations | [service](service.md) |
| | ui-testing | browser-tests · repairing-tests · states-and-forms · mobile | [ui](ui.md) |
| | quality-attributes | performance · security · accessibility · resilience · compatibility-and-locale · safety-and-abuse · usability | [quality-attributes](quality-attributes.md) |
| **Can we trust the answer?** | suite-strength | planting-bugs · test-smells | [adequacy](adequacy.md) |
| | determinism | flake-hunt · test-data-and-environments | [determinism](determinism.md) |
| | agent-written-tests | agent-workflow · tamper-checks · testing-ai-features | [ai-and-testing](ai-and-testing.md) |
| **What did nobody think of?** | explore-and-report | sessions · bug-reports · investigating | [exploration](exploration.md) |
| **What do we tell the decider?** | release-evidence | gates · triage · shipping · escapes | [release](release.md) |
| **Which of these do I need?** | test-lead | starting-from-little · suite-health-check | [process](PROCESS.md) |

## Skills by process step

| Step | First | Also |
|---|---|---|
| 1 Frame, 2 Map | risk-first-strategy, testing-as-work | explore-and-report |
| 3 Design | case-design, oracle-discipline | agent-written-tests |
| 4 Place | right-level | operadic-testing |
| 5 Build | service-testing, ui-testing, quality-attributes | suite-strength, determinism |
| 6 Run and triage | release-evidence | determinism, operadic-testing (locate) |
| 7 Report | release-evidence | explore-and-report |
| 8 Learn | release-evidence (escapes) | risk-first-strategy |

## Out of scope, on purpose

Hardware-in-the-loop and embedded real-time, safety certification (DO-178C, ISO 26262, IEC 62304), games, formal proof. Ordinary audited work is in
scope: `skills/testing-as-work/references/audit-evidence.md`.
The laws still apply; the techniques need specialists. For formal proof lanes see agentic-test-harness.

How these pages were made, and how to add one: [METHOD.md](METHOD.md).
