# States and forms

**Read when** you test a screen or a form.

## Ten states of a screen

1. First ever visit. 2. Loading. 3. Empty. 4. One item. 5. Normal. 6. Too many, or too long.
7. Part failed. 8. All failed. 9. Not allowed. 10. Changed by someone else meanwhile.

Stub the response for each and look. Assert what the user is told and **what they can do next**. "Something went wrong"
with no button is a dead end, so it is a bug.

## Forms

| Try | Must be true |
|---|---|
| Submit empty | each error next to its field, announced, focus on the first one |
| One wrong field | everything else they typed is kept |
| Paste with spaces, autofill, password manager | accepted |
| Double click on Submit | one submission |
| Slow server | button shows progress; leaving is safe |
| Server refuses what the browser allowed | the message still lands on the right field |
| Session expired | nothing typed is lost |
| Refresh or Back after success | not sent twice |
| Keyboard only; 200% zoom; 320 px wide | can finish |
| Long translations, right-to-left | nothing cut off, order still makes sense |

Test each validation *rule* at unit or service level. Here, check once that a refusal is shown well.

## Data that shows layout bugs

A 60-character name with no spaces · a price of €1,234,567.89 · zero · a missing image · 200 rows · emoji · German.

**Deeper:** `../../case-design/references/nasty-values.md`, `../../quality-attributes/references/accessibility.md`, `../../../wiki/ui.md`.
