# Who does what

**Read when** roles are unclear, testing arrives too late, or someone joins.

## A default split

| Work | Usually |
|---|---|
| unit and seam checks | the developer who changes the code |
| risk map, cases, expected results | tester leads; everyone adds |
| journeys, exploration, quality attributes | tester, with developers |
| fixing a red build | whoever sees it first |
| accepting a risk | the owner of the product, by name |

Change it to fit, and write it down. "Everyone owns quality" without a name means no one looks.

## How independent?

| Risk | Who checks |
|---|---|
| low | the author, with a fresh look and a planted bug |
| normal | another person in the team |
| money, safety, identity, law | someone who did not build it and can say no |

Independence buys fresh eyes and costs knowledge. A separate test department far away has much of the first and little of the second.

## With developers, every week

1. **Before code, 25 minutes:** product, developer, tester. Rules, one example for each, open questions. Too many rules? Split the story.
2. **Before merge, 10 minutes** at the developer's screen: try the top two risks together. Cheaper than any ticket.
3. **After a bug:** look at it together. Talk about the code and the hole, never the person.

## A new tester's first two weeks

Use the product as each role. Read `ESCAPES.md` and the last twenty bugs. Sit with support for half a day. Fix one flaky test. Run one
charter. Write down **every surprise**: new eyes last about two weeks, and the list is worth more than the onboarding.

## What to look for, and grow

Curiosity, clear writing, suspicion without hostility, knowledge of the domain, enough code to look for themselves, and being able to
say "I don't know yet" to a room that wants a yes.

**Deeper:** `../../explore-and-report/references/bug-reports.md`, `../../../wiki/work.md`.
