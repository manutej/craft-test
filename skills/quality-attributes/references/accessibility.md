# Accessibility

**Read when** a person will use the thing. The question is not "does it pass WCAG?" [S50] but "who cannot finish?"

## Twenty minutes for each journey

1. **Scan** each state, not only the page at rest: open the dialog, trigger the error, expand the menu. (2 min)
2. **Keyboard only.** Tab, Shift+Tab, Enter, Space, arrows, Escape. Can you see where you are? Reach everything? Leave
   everything? Does focus go somewhere sensible after closing or deleting? (5 min)
3. **Screen reader**, eyes off the screen. Does each control say what it is and what it does? Are errors and updates
   spoken? Does the order make sense? (8 min)
4. **Zoom to 400%**, or 320 px wide. Nothing lost, no scrolling in two directions. (2 min)
5. **Look.** Contrast, meaning by colour alone, motion that cannot be stopped, small targets, time limits. (3 min)

## What scanners cannot judge

Whether the alt text is *right* · whether the order makes sense · whether focus lands somewhere useful · whether an error
helps · whether a custom widget behaves as its role promises · whether the words are clear.

In Deque's own study, automated tests found 57% of issues *by count*, because a few kinds such as contrast are very
common; yet only 16 of 50 criteria had any automated finding [S25]. Both numbers are true. Plan for the second.

## Keep as automated checks

- A scan on every component state and every journey step; no new violations.
- Accessible name and role asserted through your locators: `getByRole('button', { name: 'Remove Mug' })`.
- One keyboard-only journey in the browser suite.

## With people

Watch people who use assistive technology do a real task. Two sessions change more than fifty tickets.

**Deeper:** `../../ui-testing/references/states-and-forms.md`, `../../../wiki/quality-attributes.md`.
