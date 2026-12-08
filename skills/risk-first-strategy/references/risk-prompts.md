# Risk prompts

**Read when** your risk list is thin or only contains happy-path failures. Read each prompt and wait ten seconds.

## By kind of harm

Money wrong · data lost · data shown to the wrong person · someone locked out · someone let in · safety · legal duty
missed · cannot undo · cannot explain what happened · everyone down · one customer silently wrong for months.

The last one is the most often missed: quiet, partial, wrong.

## By place in the product

| Look at | Ask |
|---|---|
| **Input** | Empty, huge, duplicate, malformed, hostile, another alphabet, pasted from Excel? |
| **State** | First use, half-finished, expired, returned to with the back button, two tabs? |
| **Time** | Midnight, month end, 29 February, clock change, two zones, slow clock? |
| **Others** | Two people at once, same person on two devices, admin edits meanwhile? |
| **Dependencies** | Slow, wrong, down, rate-limited, changed format, answered twice? |
| **Data** | Old records, migrated records, the biggest customer, the customer with none? |
| **Change** | Old and new version both running, rolled back, feature flag half on? |
| **Operation** | Restart mid-job, disk full, certificate expired, job ran twice or never? |
| **People** | Keyboard only, screen reader, one hand on a phone, second language, angry? |

This list is ours. Bach's Heuristic Test Strategy Model [S22] is the deeper, better-tested version of the same idea.

## Ranking without arguing

1. Write each failure on a line.
2. For each pair at the top ask one question: *if only one of these could be checked before release, which?*
3. Stop when the first five have an order.

| | Unlikely | Plausible | Likely |
|---|---|---|---|
| **Cannot be undone** | check it | check it first | stop, fix the design |
| **Painful** | a quick look | check it | check it first |
| **Annoying** | list as not tested | a quick look | check it |

**Deeper:** `testability.md`, `../../../wiki/strategy.md`.
