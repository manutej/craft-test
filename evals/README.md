# Evaluation

## 1. Does it make a reviewer find more? No, not here.

**Set-up.** A small loyalty-points repository: requirements, code, 18 passing tests, browser tests, an API contract, CI. Sixteen planted test
defects, four of them visible only across files. Four traps: correct practice that looks odd. The answer key and the scoring script were hashed
before any reviewer ran. Eight fresh agents: two models, with and without the plugin, two runs each.

| | Run 1 | Run 2 |
|---|---|---|
| small model, no plugin | 16 of 16 | 16 of 16 |
| small model, with plugin | 16 | 15 |
| mid model, no plugin | 14 | 16 |
| mid model, with plugin | 16 | 16 |

Without: 15.5 on average. With: 15.75. One trap was reported, by a reviewer with the plugin. **No difference worth the name.**

**What we take from it.** Given the requirements and asked to review, current models already find planted defects. The task was too easy to
separate the two groups, the scorer matches key phrases and is generous, and eight runs are few. The plugin has to earn its place elsewhere: in
deciding *what* to test, in the situations no repository shows, and in keeping habits consistent across a team. None of that has been measured.

**A better trial** would give agents a vague story and no answer in the repository, have them plan and write the tests, and count which planted
product faults those tests catch. It needs harder material and more runs.

## 2. Is it complete? The map and the interview

Breadth is measured against 231 outside headings ([research](../research/README.md)). The [interview](INTERVIEW.md) asks from the other side: what
did your last year need? Nobody has answered it as a respondent yet. We only used its questions to search our own pages: nine led to nothing or
next to nothing (estimating, what not to automate, acceptance, audit evidence, metrics, upkeep, onboarding, manual cases, upgrades). All nine are
now in `testing-as-work`.

**Please answer it,** or give it to a senior tester and send back the result. It is the most useful contribution there is.

## 3. Can it be broken? The attacks

Two hostile reviewers, 65 findings. Summary and what changed: [FINDINGS.md](../research/FINDINGS.md).
