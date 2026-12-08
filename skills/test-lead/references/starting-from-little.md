# Starting from few or no tests

**Read when** you inherit code without tests and someone wants to change it. Do not start by raising coverage.

1. **Get one command that runs.** One trivial test, on a clean checkout, in CI. It proves the harness works.
2. **Write one smoke test of the journey that earns the money.** Real browser or real API call. It is slow and crude, and
   worth more than the next hundred unit tests.
3. **Read the last twenty bugs and the last twenty commits.** Where they overlap is where you work first.
4. **Pin what you are about to touch.** Feed it real inputs, record the outputs, name the tests
   `characterises_…`. They say *what is*, not *what is right*. If an output looks wrong, ask; do not fix it silently.
5. **Find a seam.** A place where you can change behaviour without editing there: a constructor argument, a function
   parameter, an environment setting. Make the smallest safe change that creates one.
6. **New and changed code gets real tests.** Seen red first. No exceptions from today; no back-filling campaign either.
7. **Every escaped bug adds one check and one line to the risk map.**

## The first month

| Week | Aim |
|---|---|
| 1 | Suite runs in CI; one smoke test; red blocks the merge |
| 2 | Top three risks have one check each |
| 3 | Pin and cover the module with the most churn |
| 4 | Read a month of results: which checks caught something? |

## Traps

- A coverage target. People will meet it with tests that assert nothing.
- Asking an AI to "add tests to everything". From the code alone it tends to write today's bugs down as expected ([S05]).
- A rewrite "to make it testable", with nothing pinned first.

**Deeper:** `../../../wiki/strategy.md`, `../../oracle-discipline/references/oracle-catalogue.md`.
