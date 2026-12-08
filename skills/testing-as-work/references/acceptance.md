# Acceptance, pilots and betas

**Read when** customers or the business will try it before they accept it. The question is not "does it work?" but "can we
run our business on it?"

## Before the build

1. Who accepts, by name? What will they decide with?
2. Agree the acceptance criteria as examples with numbers (`../../risk-first-strategy/references/before-code.md`).
3. Agree what happens to each kind of finding:

| Finding | Blocks go-live? |
|---|---|
| defect: breaks an agreed example | by the severity rule you agree now |
| missed requirement: we both forgot | owner decides |
| new wish | no; goes on the list |
| training or wording | no; fix the help |

## During

1. Start only after your own checks pass. Their time is for what you cannot see.
2. Real people do **their own work**: month end, the worst customer, the Friday rush. Not your scripts.
3. Their data shapes, masked. Their printers, their permissions, their spreadsheets.
4. Sit next to them. Do not help for the first five minutes. Write down every workaround.
5. Triage daily, with the person who decides in the room.

## Replacing an old system

Run both in parallel for one full cycle, usually a month end. Reconcile totals and explain every difference. Some will be bugs
in the **old** system that people now rely on. Those are decisions, not defects.

## Pilot and beta

Choose people who will complain. Give them one way to report and answer within a day. Decide beforehand what would make you
stop. Silence is not acceptance: look at whether they used it.

**Deeper:** `../../quality-attributes/references/usability.md`, `../../../wiki/work.md`.
