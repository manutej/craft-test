---
applyTo: '**/e2e/**,**/*.spec.ts,**/*.spec.js,**/*.test.tsx'
---

# ui-testing: can a person get it done?

## Reflexes

- **UI1. Find things the way people do:** role and name, then label, then text; a test id when there is no better handle.
  Never position, generated class or long CSS path.
- **UI2. Wait for what the user waits for.** Assertions that retry. Never a fixed sleep.
- **UI3. Assert what the user can perceive:** the message, the total, where they are now. Not CSS classes or component state.
- **UI4. Set up through the API, act through the UI.** Only the test *about* login logs in through the form.
- **UI5. Test the states, not only the success:** loading, empty, one, many, too long, refused, offline, slow, stale.
- **UI6. Do what people do:** double click, Back, refresh half-way, two tabs, paste, autofill, Enter.
- **UI7. Every journey once with the keyboard only.** Focus visible, order sensible, focus returns after a dialog.
- **UI8. A repair changes how you find it, never what you assert.** Same role, same name, or it is a product change.
- **UI9. Stub third parties in everything that blocks a merge,** and check your handling of each answer. Keep one scheduled journey through the
  real sandbox for each integration that earns money.
- **UI10. Keep the evidence:** trace, screenshot, network and console log for every failure. A console error fails the test
  unless it is on a short list.

## What belongs here

| Keep in a browser | Move down |
|---|---|
| Can they find it, reach it, finish it | discount rules |
| Layout, stacking, focus, scrolling | field validation rules (keep one per form) |
| Navigation, session, deep links | permissions (keep one denied page) |
| What an error looks like | every error code |

## Red flags

- `sleep(3000)`, `waitForTimeout`, `networkidle` as a habit.
- `div:nth-child(3) > span`, `.css-1x2y3z`.
- `click({ force: true })`: it hides the overlay that blocks real users.
- Page objects that contain assertions or business logic.
- A test that needs the previous test.
- Tests only at 1280 × 720, in English, with a fast network.

## Findings

`[ui-testing · UI2 · HIGH] checkout.spec.ts:18: waits 3 s, then reads the total once → flaky, and slow when it passes → await expect(total).toHaveText('€18.00')`.

