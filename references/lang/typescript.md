# TypeScript and JavaScript tells

Read when you write or review Vitest, Jest or Playwright tests. Check names against your installed versions.

| Trap | Why | Do |
|---|---|---|
| `expect(locator).toBeVisible()` without `await` | never evaluated in time | lint: `no-floating-promises` |
| `expect(await loc.textContent()).toBe(…)` | reads once | `await expect(loc).toHaveText(…)` |
| `expect(promise).rejects.toThrow()` without `await` | passes before it settles | `await expect(…).rejects…` |
| `expect(fn())` where `fn` throws | fails outside the matcher | `expect(() => fn()).toThrow(CardRefused)` |
| `forEach(async …)` | not awaited | `for…of`, or `Promise.all` |
| Assertion in `catch` or in a callback | may never run | `expect.assertions(n)`, or `rejects` |
| `toBeTruthy`, `toBeDefined` | nearly everything passes | the value |
| `toMatchObject`, `objectContaining` | extra wrong fields pass | `toEqual`, `toStrictEqual` where it matters |
| `vi.mock` of your own pure module | tests the mock | use the real one |
| `as any` in fixtures | the type change that breaks you goes unseen | typed builders; `satisfies` |
| Fake timers with real promises | hangs or order surprises | the async timer functions |
| `--passWithNoTests`, `it.only` | green on nothing | remove; forbid focused tests in CI |
| `waitForTimeout`, `force: true` | hides the real state | wait for what the user sees |
| Snapshot of a whole page | unread diffs | small inline snapshots |

## Useful

Testing Library queries by role · MSW at the network edge, handlers typed from the API schema · fast-check (properties, model-based) ·
Stryker · Playwright with `fullyParallel`, `forbidOnly`, `trace: 'retain-on-failure'`, and flaky results reported · axe in component and
journey checks.

**Types as tests:** parse outside data at the edge with a schema (zod, valibot). A cast is a promise nobody checks.
