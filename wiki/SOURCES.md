# Sources

Every number in this plugin points here. **Status** is how the source was checked for this version (8 December 2026):

- `retrieved`: the source, its abstract, or an excerpt of it was returned by a search that day. Not read cover to cover.
- `secondary`: the figure was read in a later paper that cites the original.
- `recalled`: widely known, written from general knowledge, **not re-read**. Check before quoting it to a client.

## Incidents

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S01 | CrowdStrike, *External Technical Root Cause Analysis: Channel File 291*, 6 Aug 2024. crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf | 21 inputs validated, 20 supplied; no test for a non-wildcard value in field 21 | retrieved |
| S40 | NASA, *Mars Climate Orbiter Mishap Investigation Board, Phase I Report*, 1999, llis.nasa.gov; NASA safety message, Aug 2009 | One program wrote pound-force seconds, the next expected newton seconds; no evidence of complete end-to-end testing of that software | retrieved |
| S52 | US SEC, press release 2013-222 and order on Knight Capital Americas LLC, 2013 | New code missing on the eighth server; a reused flag; 97 unread emails; over 4 million orders in 45 minutes | retrieved |
| S53 | GitLab, *Postmortem of database outage of January 31*, 2017, about.gitlab.com/blog | Backups could not be found or used when needed | retrieved |
| S54 | Gunawi et al., *Why Does the Cloud Stop Computing?* SoCC 2016 (figures via arXiv:1806.03210) | Of 597 outages, about 15% from code bugs and 10% from configuration; a Microsoft study saw fewer configuration causes, so mixes differ | secondary |
| S41 | *Ariane 5 Flight 501 Failure, Report by the Inquiry Board*, 1996 | A reused part met inputs outside its old envelope | recalled |

## AI-written tests

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S04 | Konstantinou et al., *Can we find bugs using LLM-generated oracles?* arXiv:2410.21136 | Generated oracles tend to capture what the program does | retrieved |
| S05 | *On the Risks of using LLM-Generated Tests for Regression Testing*, arXiv:2610.11835 | Faults **injected** into 145 merged pull requests (SciPy, Qiskit, pandas); tests generated from the faulty code by one small model. 8.4–16.9% of the tests enforced the fault, 2.4–4.8% revealed it. Mutants, not real bugs; the authors say so | retrieved |
| S06 | *Evaluating and Mitigating the Misguidance Effect of Buggy Code in LLM-Generated Unit Tests*, arXiv:2607.22883 | Showing a model buggy code raises misguided tests and suppresses useful ones | retrieved |
| S07 | Zhong, Raghunathan, Carlini, *ImpossibleBench*, arXiv:2510.20270 | Agents exploit tests when spec and test conflict; stronger models generally did so more | retrieved |

## Suite strength

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S08 | Inozemtseva and Holmes, *Coverage Is Not Strongly Correlated with Test Suite Effectiveness*, ICSE 2014 | Low to moderate correlation once suite size is controlled | retrieved |
| S09 | Zhang and Mesbah, *Assertions Are Strongly Correlated with Test Suite Effectiveness*, FSE 2015 | Assertions matter, not only execution | retrieved |
| S10 | Just et al., *Are Mutants a Valid Substitute for Real Faults?* FSE 2014 | Mutant detection correlates with real fault detection, independent of coverage | retrieved |
| S11 | Petrović, Ivanković, Fraser, Just, *Does mutation testing improve testing practices?* ICSE 2021, arXiv:2103.07189 | About 15 million mutants at Google; mutants are coupled with real faults | retrieved |
| S29 | Chen et al., ASE 2020, cs.ubc.ca/~rtholmes/papers/ase_2020_chen.pdf | **Disputes** treating suite size as a confounder, so S08 is contested | retrieved |

## Design, strategy, exploration

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S12 | NIST, *Interactions involved in software failures*, csrc.nist.gov (combinatorial testing project) | Nearly all studied failures involved 1 to 6 factors, most only 1 or 2 | retrieved |
| S13 | Yuan et al., *Simple Testing Can Prevent Most Critical Failures*, OSDI 2014 | 198 failures in five systems: 92% of catastrophic ones came from wrong handling of signalled errors; almost all need 3 nodes or fewer | retrieved |
| S22 | Bach, *Heuristic Test Strategy Model* v6.3, satisfice.com | Project, product, quality criteria, techniques | retrieved |
| S23 | Bach and Bach, *Session-Based Test Management*, 2000 | Charters, sessions, debriefs | secondary |
| S24 | Beck, *Test Desiderata* | Twelve properties; give one up only for something of greater value | retrieved |
| S42 | Barr, Harman, McMinn, Shahbaz, Yoo, *The Oracle Problem in Software Testing: A Survey*, IEEE TSE 2015 | Specified, derived, implicit oracles | recalled |
| S43 | Kaner, *Bug Advocacy* (BBST course) | Replicate, isolate, maximise, generalise | recalled |
| S44 | Zeller and Hildebrandt, *Simplifying and Isolating Failure-Inducing Input*, IEEE TSE 2002 | Delta debugging | recalled |
| S45 | Claessen and Hughes, *QuickCheck*, ICFP 2000 | Property-based testing | recalled |
| S46 | Feathers, *Working Effectively with Legacy Code*, 2004 | Seams; characterisation tests | recalled |
| S47 | Meszaros, *xUnit Test Patterns*, 2007; Fowler, *Mocks Aren't Stubs* | Names for test doubles | recalled |
| S48 | Winters, Manshreck, Wright, *Software Engineering at Google*, 2020 | Test sizes; prefer real, then fakes | recalled |

## Yardsticks used to test the map for completeness

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S55 | ISTQB, *Certified Tester Foundation Level Syllabus* v4.0 (headings via heyallan.github.io/istqb-ctfl) | Section headings | secondary |
| S56 | IEEE Computer Society, *SWEBOK Guide* v4.0, topics page, computer.org | Headings of chapter 5 | retrieved |
| S57 | ISO/IEC 25010:2023 (names via quality.arc42.org and blog.johner-institute.com; the standard itself is sold) | 40 subcharacteristics | secondary |

## Determinism

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S02 | Micco, *Flaky Tests at Google and How We Mitigate Them*, Google Testing Blog, 2016 | 1.5% of runs flaky; about 84% of pass-to-fail transitions involve a flaky test | retrieved |
| S03 | Luo et al., *An Empirical Analysis of Flaky Tests*, FSE 2014 | Async wait 45%, concurrency 20%, order dependency 12% (figures via arXiv:1906.00673) | secondary |
| S30 | *Flaky Tests in a Large Industrial DBMS (SAP HANA)*, arXiv:2602.03556 | Causes differ between kinds of project and test | retrieved |

## Service, UI, quality attributes, release

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S25 | Deque, *Automated Accessibility Coverage Report*, 2021 | 57% of issues by volume, but automated findings in only 16 of 50 WCAG 2.1 AA criteria. **Vendor study** | retrieved |
| S26 | Playwright, *Best Practices*, playwright.dev/docs/best-practices | User-visible behaviour, role locators, web-first assertions, no third parties | retrieved |
| S27 | Pact docs, *Contract Tests vs Functional Tests*; *What is Pact good for?* docs.pact.io | Contract tests check messages, not side effects | retrieved |
| S28 | Schroeder et al., *Open Versus Closed: A Cautionary Tale*, NSDI 2006, via brooker.co.za/blog/2023/05/10/open-closed | Closed load generators understate tail latency (coordinated omission) | secondary |
| S31 | *Silent Success: A Release Gate That Passed on Checks It Never Ran, and Eight More*, arXiv:2609.30307 | Gates that pass on nothing (title and an excerpt only) | retrieved |
| S49 | OWASP Web Security Testing Guide; ASVS | Security test inventory | recalled |
| S50 | W3C, WCAG 2.2 | Accessibility criteria | recalled |

## Composition (operadic testing)

| Id | Source | What we use it for | Status |
|---|---|---|---|
| S14 | Rainsberger, *Integrated Tests Are a Scam* (later *Beware the Integrated Tests Scam*), 2009 onward | Path counts multiply; collaboration tests plus contract tests | retrieved |
| S15 | van der Bijl, Rensink, Tretmans, *Compositional Testing with ioco*, FATES 2003 | Conforming parts give a conforming whole **when no input is left unspecified** | retrieved |
| S16 | Daca, Henzinger, Krenn, Ničković, *Compositional Specifications for ioco Testing*, arXiv:1904.07083 | In general, conformance is **not** preserved by parallel composition | retrieved |
| S17 | van Cuyck, van Arragon, Tretmans, *Compositionality in Model-Based Testing*, arXiv:2307.03701 | Weaker assumptions and an associative composition operator | retrieved |
| S18 | Foley, Breiner, Subrahmanian, Dusel, *Operads for complex system design specification, analysis and synthesis*, Proc. R. Soc. A 2021, arXiv:2101.11115 | Operads separate how parts compose from what they mean | retrieved |
| S19 | Bakirtzis, Fleming, Vasilakopoulou, *Categorical Semantics of Cyber-Physical Systems Theory*, arXiv:2010.08003 | An algebra of contracts on wiring diagrams | retrieved |
| S20 | Spivak, *The operad of wiring diagrams*, arXiv:1305.0297; Yau, *Operads of Wiring Diagrams*, arXiv:1512.01602 | The mathematics | retrieved |
| S21 | Bottman and Richardson, *Operads for compositional reasoning in LLMs*, arXiv:2606.13634; Bottman, Liu, Richardson, *Operadic consistency*, arXiv:2606.13649 | Compare the answer from the parts with the answer from the whole | recalled |
| S51 | McCullough, *Noninterference and the Composability of Security Properties*, 1988 | Two secure parts can make an insecure whole | recalled |

## Not found

We searched for published work that applies operads, by name, to UI or backend software testing and found none. The
nearest neighbours are S14 to S19. `craft-test:operadic-testing` is therefore a **synthesis**, not an established method.
