# Shipping, watching, hotfixing

**Read when** a release decision is near, or something is already wrong in production.

## Before

1. Top risks: each has evidence for **this** build, or is on the "not tested" list.
2. Known issues, with who accepted them.
3. Way back tried: rollback or flag. What happens to data written meanwhile?
4. What will we watch, what is normal, who looks, until when?
5. Can support explain the change?

## During

| Step | Look at | Go on when |
|---|---|---|
| Deploy, no traffic | smoke: log in, read, write, pay in test mode | all pass |
| 1 to 5% | errors, latency, **orders a minute**, against the old version at the same time | no worse, enough traffic to tell |
| 25%, then all | the same, plus support messages | same |

"Enough traffic to tell": 200 clean requests rule out a disaster (more than about 1.5% errors), not a rise from 0.1% to 0.3%. Decide the
smallest rise you must see, then size the step (about 3 ÷ that rate with no errors seen).

Smoke-test **every machine or region**, and compare the versions they report. Knight Capital's new code missed one server of eight [S52].

## Testing in production, safely

Marked test accounts, excluded from reports and real fulfilment · read-only where possible · no real personal data · agreed
with operations · cleans up · alarm if the check itself stops running.

## Hotfix

Pressure is when discipline pays. The short version:

1. Can we turn it off? Can we roll back? **First ask whether a migration ran or new-format data was written.** If the old code cannot read it,
   rolling back makes it worse: use the flag or fix forward.
2. Reproduce. One check, seen red.
3. Smallest change. A second person reads it.
4. Run: the new check, the module, the money journey, smoke.
5. Say what was skipped. Run the full suite *after* release and put a name on it.
6. The same fault elsewhere? Data already damaged?

**Deeper:** `escapes.md`, `../../../wiki/release.md`.
