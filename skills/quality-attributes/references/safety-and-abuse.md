# Harm: accidents and abuse

**Read when** a failure, or a determined person, could hurt someone or take something. For certified safety work use the relevant
standard and a specialist; this page is for everyone else, where software still controls doses, doors, money and information.

## Start from the harm

1. **What must never happen?** Write three to seven sentences. "A patient is shown someone else's dose."
2. **How could it?** For each control or action, ask four questions:
   - it does **not** happen when needed;
   - it happens when it must **not**;
   - too early, too late, wrong order;
   - stops too soon, goes on too long.
3. **What stops it?** Prefer, in this order: make it impossible; detect and go to a safe state; warn; train.
4. **Test the stop, not only the feature.** Cause the condition and watch the safe state.

## Failing safely

| Check | Example |
|---|---|
| power or network lost half-way | pump keeps the last safe rate, or stops and alarms; somebody decided which |
| sensor or input nonsense | refused, not averaged |
| limits | the maximum cannot be passed by any route: UI, API, import |
| warnings | seen, understood, not one of forty |
| joined to other systems | their failure does not remove your limit |

## The person who wants to cheat

Give one tester an hour and a goal: *get money, goods, data or attention you should not have, using only normal features.* Refund
twice, vouchers on vouchers, change the order after approval, invite yourself, cancel after use, a thousand free trials, harass
someone through the gift message. Automated scans find none of these.

Who is hurt if a partner, a parent or a boss has access to this account? Location, read receipts, shared calendars, saved addresses.

**Deeper:** `security.md`, `resilience.md`, `../../../wiki/quality-attributes.md`.
