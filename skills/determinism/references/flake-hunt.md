# Hunting a flake

**Read when** a test sometimes fails.

1. **Collect.** The last ten failures: same assertion, same machine, same hour, same neighbours? Two different messages may
   be two problems.
2. **Reproduce.** Loop it 100 times as CI runs it. Nothing? Add pressure, one kind at a time: fewer CPUs, slower network,
   random order, parallel, different date, different time zone.
3. **Halve it.** Order-dependent? Run half of the earlier tests before it; keep the half that makes it fail; repeat.
4. **Say what happens, in order.** "The click arrives before the handler is attached." If you cannot write that sentence, you
   have a guess, and a fix for a guess is a longer sleep.
5. **Ask whether a user could hit it.** Slow phone, double click, two tabs. If yes, it is a product bug: report it and fix it there.
6. **Fix the cause.**

| Cause | Fix | Not a fix |
|---|---|---|
| Waits by time | wait for the state the user sees | longer sleep |
| Handler not ready | product shows disabled until ready | click twice |
| Shared data | own data, unique ids | run in series |
| Order | fresh set-up; undo in a `finally` or fixture | fix the order |
| Clock | pass in or freeze it | wider tolerance |
| Unordered results | sort, or compare as a set, *if order is not promised* | |
| Floating point | tolerance chosen from the domain | tolerance that happens to pass |
| Outside service | stub, plus a scheduled real check | retry |
| Leftovers: ports, files, processes | random port, temp folder, kill in clean-up | restart the agent |

7. **Prove it.** Make the bad timing happen every time (a delay or a barrier). Red without the fix, green with it. Then
   *3 ÷ failure rate* clean runs.

## If you must move on today

Quarantine: out of the gate, still running and recorded. Ticket, owner, expiry within two weeks. Write in the release
report what is unchecked meanwhile. If it guards a top risk, someone checks that by hand.

**Deeper:** `test-data-and-environments.md`, `../../../wiki/determinism.md`.
