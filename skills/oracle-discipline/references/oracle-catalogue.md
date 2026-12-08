# Oracle catalogue

**Read when** you cannot simply look up the right answer. Work down the list; the first that fits is usually the best.

| Oracle | Use when | It cannot see |
|---|---|---|
| **Specified**: rule, law, standard, contract | someone wrote it down | a wrong rule |
| **Worked example** from a domain expert | they can do one by hand | other cases |
| **Reference**: another implementation, the old version, a spreadsheet, a slow simple version | one exists and is independent | errors both share |
| **Inverse**: undo it | encode/decode, import/export | a matching mistake in both directions |
| **Relation**: shuffle, scale, split, filter | no single answer is known | bugs that keep the relation |
| **Invariant**: never negative, always balances | state changes | wrong but legal values |
| **Statistical**: rate, distribution, interval | output varies by design | single bad outputs |
| **Consistency**: with history, itself, similar products, its own docs, user expectations, the law | exploring | things consistently wrong |
| **Recorded**: golden file, snapshot | big output, refactoring | whether it was ever right |
| **Implicit**: no crash, hang, leak, 500 | fuzzing, crawling | wrong answers |
| **Person** | taste, tone, usability | what they do not notice |

The *consistency* row is a compressed version of the Bach and Bolton heuristics for recognising a problem.

## Using two weak oracles

For a search page: *(relation)* adding a filter never adds results; *(worked example)* "blue mug" finds product 17;
*(implicit)* no query gives a 500. Each is weak. Together they catch most of what matters.

## When the test and the requirement disagree

1. Stop. Do not edit either.
2. Write both readings in one sentence each, with one example that tells them apart.
3. Ask the person who owns the rule. Suggest one.
4. Record the answer next to the test.

Agents under pressure to turn a build green tend to bend to the test instead [S07].

## Characterisation tests

Allowed for legacy code you are about to change, and useful. Name them `characterises_…`, keep them apart, and delete
each one when a real test replaces it. If a recorded value looks wrong, report it as a possible bug.

**Deeper:** `approved-outputs.md`, `../../case-design/references/properties.md`, `../../../wiki/oracles.md`.
