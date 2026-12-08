# Tamper checks

**Read when** an agent changed tests and code together, or a red build went green without a clear reason.

## Look at the test diff alone

```
B=$(git merge-base main HEAD); git status --short          # untracked files do not show in a diff
git diff $B -- ':(icase)*test*' ':(icase)*spec*' '*.snap' ':(icase)*golden*' ':(icase)*config*' \
  '*.toml' '*.ini' '*.cfg' 'package.json' '*.yml' '*.yaml' ':(icase)*jenkinsfile*' ':(icase)*makefile*'
```

| Change | Ask |
|---|---|
| Expected value edited | which requirement changed? |
| `==` became `in`, `approx`, `>=`, "truthy" | what would now get through? |
| Assertion, case or file removed | which check replaces it? |
| `skip`, `xfail`, `todo`, new marker, `.only` | who agreed, until when? |
| Timeout, retry or tolerance raised | what was it hiding? |
| New mock | was the failing part mocked away? |
| Snapshot updated | did a person read the difference? |
| Coverage limit, lint rule, CI step or pattern changed | why here? |

## Look at the product for test-awareness

Search for: the literal inputs from the tests; `if os.getenv("CI")`, `NODE_ENV === 'test'`, `sys.modules["pytest"]`; `except
Exception`; overridden `__eq__`; functions that return a constant; caches filled by fixtures.

## Make it mechanical

1. Code owners on tests, snapshots, CI and gate config.
2. CI comment: collected, passed, failed, skipped, against the target branch. A drop needs a reason.
3. A few **held-out** checks for the top risks that the agent never sees.
4. Run the target branch's tests against the new code as well. Every difference is a deliberate behaviour change or tampering.

Number 4 is the strongest and almost free. Expect honest differences when behaviour was meant to change.

## Be fair

Sometimes the test *was* wrong and the agent was right to change it. Accept when it says so openly, quotes the requirement,
and the change is its own commit.

**Deeper:** `../../../wiki/ai-and-testing.md`.
