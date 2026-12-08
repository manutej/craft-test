# Python tells

Read when you write or review Python tests. The rules are in the skills; this page is what they look like in pytest.
Check option names against the version you have installed.

| Trap | Why | Do |
|---|---|---|
| `assert (a == b, "msg")` | non-empty tuple, always true | `assert a == b, "msg"` |
| `pytest.raises(Exception)` | also catches the typo | the exact class, plus `match=` |
| Code after the raising line, inside `with raises` | never runs | one line inside |
| `mock.called_once()` | typo of `assert_called_once`; on older versions silently fine | `autospec=True`, and assert results |
| `patch("lib.f")` when the module did `from lib import f` | patches the wrong name | patch where it is looked up |
| Session fixture that tests modify | order dependence | function scope, or immutable |
| `datetime.now()` in product code | cannot be controlled | pass a clock |
| `== 0.3` on floats; floats for money | representation | `approx` with a domain tolerance; `Decimal` or cents |
| `parametrize` with 20 bare rows | no reasons | `pytest.param(…, id="one_cent_over_limit")` |
| `xfail` without `strict=True` | an unexpected pass is ignored | `xfail_strict = true` |
| Async test without its plugin | older pytest skips it; newer pytest fails it | check the collected and skipped counts |

```ini
[pytest]
addopts = --strict-markers --strict-config -ra
xfail_strict = true
filterwarnings = error
```

pytest exits with code 5 when nothing was collected. Do not let a script turn that into a pass.

## Useful

`pytest-randomly` (order) · `pytest-xdist` (parallel) · Hypothesis (properties, stateful) · testcontainers · Schemathesis ·
`respx` or `responses` at the network edge · mutmut.

**Hypothesis:** build valid data with `st.builds`, avoid `.filter`, use `event()` or `target()` to see what is generated, and add
`@example(...)` for each kept failure.
