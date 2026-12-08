# The plan file

**Read when** you are writing `plan.json` or `optest check` complains.

A complete plan with nesting, replies and a queue is in `examples/signup-plan.json`. Copy it and change it.

| Field | Meaning |
|---|---|
| `in`, `out` | Ports by name. An output lists `sends`, an input lists `accepts`. A box with children can need both on one port: seen from inside, its input is a source (`sends`) and its output is a sink (`accepts`). |
| `type` | Shape **and meaning**. Two ends of a wire must match exactly: `money.cents` never meets `money.units`. |
| `children` | The parts inside. A box without children is a leaf and is tested as a **box**; a box with children is tested as a **whole**. |
| `wires` | `child.port` to `child.port`. `.port` is the enclosing box's own port. Wires to the edge of a box need no check of their own. |
| `check` | A name, or a list of names. All must pass. Use the test's real name so results can be matched. |
| `standIns` | Every fake, stub server or recorded response: `"for"` a child, or `"external:stripe"`. Also allowed in a leaf. |
| `doesNotCompose` | What only this whole can show: `{ "what": …, "check": … }`, or `{ "what": …, "accepted": "name, reason" }`. Write `[]` to say you thought about it. |
| `optional`, `merge` | On a port: may stay unconnected; may be fed by several wires. |

## What `check` reports

| Level | Example | Do |
|---|---|---|
| error | `meaning differs: money.cents goes into money.units` | Fix before writing tests. This is often the bug. |
| error | `sender can produce refused; receiver does not say what it does with it` | Decide the behaviour, then add it to `accepts`. |
| error | `input payments.held is fed by nothing` | A missing wire, or an input that is not real. |
| error | `input request: takes same-again from outside and never passes it to the parts inside` | Inside and outside of the box disagree. This is where nested designs rot. |
| gap | `"number" says the shape, not the meaning` | Name the meaning. |
| gap | `no check named for this seam` | Write one, or accept the gap out loud. |
| note | `output x goes nowhere` | Dead output, or a missing consumer. |

## Drawing the awkward things

| Thing | Draw it as |
|---|---|
| A reply | a second wire back. Loops are fine. |
| A queue | a box. It takes `new` and sends `new, duplicate, late, out-of-order`. That is where those cases are born. |
| A network or gateway | a box that can add `timeout` and `same-again` |
| A database | a box when its behaviour matters (constraints, isolation); otherwise part of the service |
| Code that joins other parts | a box. Orchestrators and glue have bugs too. |
| A service you do not own | a stand-in for `external:…`, checked on a schedule |

`sends` and `accepts` know nothing about *state*: "duplicate while pending" and "duplicate after success" are different cases. Name them both
if they matter.

## Keep it small

1. One plan for each user-visible flow, not one for the company.
2. Depth 2 or 3. Split a box only if the split changes what you would test.
3. Up to about seven parts in a box. More means a layer is missing.
4. Ports carry the cases that **matter at that seam**, not every field.

## Turning test results into `results.json`

`{ "box: pricing rounds down": "pass", "seam: …": "fail" }`. Any runner's report can be mapped to this. A check with no
entry counts as **not run**, never as passed. If a check ran several times, or in several shards, write the worst result.
