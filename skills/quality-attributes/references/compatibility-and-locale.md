# Compatibility and locale

**Read when** the product runs on platforms, versions, languages or regions you do not control.

## Choose the matrix from data

1. List your real users' browsers, systems, devices and versions, by share **and by value**: the 2% on an old version may
   be your largest client.
2. Three tiers. **Full:** journeys on every release. **Light:** smoke test. **Not supported:** say so to users.
3. Use pairs, not every combination (`../../case-design/references/techniques.md`).

## Versions that must live together

Old client with new API · new client with old API · two versions of a service during a rollout · stored data from three
years ago · an export opened in last year's desktop app · a plugin written against the previous release.

## Locale

| Check | Trap |
|---|---|
| Numbers, dates, currency | `1,234` is one number in London and another in Berlin; `03/04` |
| Sorting and search | ä, ñ, Turkish i; accents typed two ways |
| Plurals and gender | languages with three or more plural forms |
| Text length | German about a third longer; Chinese much shorter but taller |
| Right-to-left | mirrored layout, numbers inside sentences, icons that point |
| Names and addresses | one name only, no postcode, state not required |
| Tax, law, holidays | not translation, but different rules |

Use **pseudo-localisation** (`[Ĉĥéçķ öüţ !!!]`) in CI. It finds hard-coded text, cut-off labels and broken encoding without
a translator.

Have a native speaker use the product. Reading a list of strings is not enough.

**Deeper:** `../../../wiki/quality-attributes.md`.
