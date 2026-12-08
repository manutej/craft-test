# Investigating a failure

**Read when** you have a symptom and not yet an explanation, or someone says "cannot reproduce".

1. **Write what you know.** Exact message, time, build, user, request id. Guesses on a separate line.
2. **Reproduce** in the same conditions. Do not simplify yet.
3. **Compare works with fails.** Same steps, two users, two builds, two machines. List every difference.
4. **Change one difference at a time.** If you change two you learn nothing.
5. **Halve.** Half the steps, half the data, half the commits (`git bisect`), half the system (cut at a seam).
6. **Make it worse, in a test environment, never on the live incident.** Faster, bigger, more often. A failure you can make certain is nearly solved.
7. **Predict.** "If it is the cache, then clearing it makes the next one pass." Run it. Wrong prediction, wrong theory.
8. **Look sideways.** Where else is the same pattern? What happened to data that is already wrong?

## Cannot reproduce?

| Hidden difference | Check |
|---|---|
| Account history, role, flags, A/B group | rebuild their settings, flags and data *shapes* on a test account. Looking through a customer's account only if policy allows it: consented, read-only, logged |
| Data volume, old records | sizes, creation dates |
| Time, zone, locale | their clock |
| Order and speed | their session log, not their memory |
| Cached version, extension, proxy | a clean profile against theirs |
| Something else running | jobs and deploys at that minute |

Still nothing: add the log line that would answer it next time, set an alarm, and leave the ticket open as *unknown*. Closing
it does not make it rare.

## Shrinking data

Remove half of the failing input. Still fails? Keep that half. Passes? Put it back and remove the other half. Then quarters,
then single items. Tools do this automatically (delta debugging [S44]; property-test shrinking).

**Deeper:** `../../operadic-testing/references/locating-faults.md`, `../../../wiki/exploration.md`.
