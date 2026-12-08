# Proving what was tested

**Read when** an auditor, a client, a regulator or a lawyer will ask. Covers ordinary audited work: finance controls, payments,
contracts. Certified safety or medical software needs its own standard and a specialist.

## The chain

requirement or control → risk → check → result → decision. Each link carries an id, and a machine can follow it.

1. **Put ids on the things you already have.** A tag on the test (`@REQ-41`), in the commit, in the report.
2. **Generate the matrix** from tags on every build. A matrix kept by hand is out of date by Friday.
3. **Look both ways.** Requirements with no check. Checks with no requirement: either a missing requirement or waste.
4. **Freeze expected results before the run.** Approved by someone who is not the tester, where the rules ask for it.
5. **Keep each run:** build, environment, data set, tool versions, who or what ran it, when, the actual result, the output.
6. **Never overwrite a failure.** Keep the failed run, the explanation and the retest. A record with no failures is not credible.
7. **Show that the tools work** in proportion to what depends on them: the gate turned red on purpose, a known bug caught.

## A judgement is evidence too

For exploratory or manual work: charter, build, notes, what was not reached, name. "Looked at it, fine" is not evidence.

## What not to do

Screenshots of every step. Rebuilding evidence the week before the audit. Signing for something you did not see. Keeping personal
data in test evidence for seven years.

## Testware is software

Tests, data builders, baselines and environment definitions live in version control, with the code they check. You should be able
to check out last March and run what was run then.

agentic-test-harness gives you signed claims and a tamper-evident ledger, if you need more than CI history.

**Deeper:** `../../release-evidence/references/gates.md`, `../../../wiki/work.md`.
