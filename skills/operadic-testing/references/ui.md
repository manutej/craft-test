# Operadic testing for user interfaces

**Read when** the parts are components, pages, flows or a design system.

A UI is already a tree of boxes: page, section, row, button. Props and events are the ports. The trouble is the many
wires nobody draws, because the browser shares almost everything.

## The undrawn wires of the browser

| Hidden wire | What it breaks | Relation that finds it |
|---|---|---|
| Global CSS, cascade, inherited styles | a part looks different inside the page | same in place |
| Stacking order, overlays, transparent layers | a button is visible but cannot be clicked | wrapper is inert |
| `transform`, `filter` or `overflow` on a parent | fixed and sticky children move or get cut off | wrapper is inert |
| Duplicate ids | a label ticks the wrong box; screen readers read the wrong name | copies are independent |
| Module-level state, shared store slice | two copies of a widget move together | copies are independent |
| Keys by position | text typed in row 2 jumps to row 1 after sorting | order only moves |
| Context providers (theme, locale, auth) | works in the component viewer, crashes in the app | same in place |
| Focus and scroll | the dialog closes and focus is lost | a real check on the whole |
| Available width | layout breaks at a width nobody tried | same in place, at three widths |

## The relations as code

`examples/ui/laws.mjs` has three helpers for Playwright. They compare what a user can perceive or do (rendered text, visibility, size,
clipping, control values, whether a click would land) between two runs in fresh browser contexts, so there is no baseline image to approve:

```js
const diff = await sameInPlace(browser, (p) => p.goto('/stories/price'), (p) => p.goto('/cart'), '.price');
expect(diff).toEqual([]);   // e.g. ["something else takes the click on button \"Cancel\""]
```

`examples/ui/run.mjs` runs them on eight faulty and eight correct pages in Chromium. Same data and same width in both runs, or the difference
is not about company. Leave numbering out of *order only moves*.

They do not see colour, font or spacing. Pair them with a visual diff for components where looks are the promise.

## Seams between UI and backend

1. Derive types and mock handlers from **one** schema that the backend is also tested against. Hand-written mocks drift.
2. List the states a response can put the screen in: loading, empty, one, many, too many, partial, error, refused,
   stale, slow. Each is a case on the wire. Most UIs are tested on "many".
3. Check the error body, not only the status code. It is what the user reads.

## What goes where

| Level | Check | How many |
|---|---|---|
| Component (box) | every state and prop that changes what the user sees; keyboard use; accessible name | many |
| Component in page (substitution) | same in place, copies independent | one for each shared component |
| Page with stubbed API (whole) | each response state | some |
| Real browser, real backend (top whole) | the few journeys that pay the bills | few |

A useful rule for cutting an end-to-end suite: if two tests differ only inside one component, move the difference down
to that component and keep one of them.

**Deeper:** `what-does-not-compose.md`, `../../ui-testing/SKILL.md`.
