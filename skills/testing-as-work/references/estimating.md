# Estimating and negotiating

**Read when** someone asks how long testing will take, or tells you when it must be done.

1. **Ask what decision the time buys.** "Open to everyone" and "show it to one customer" need different testing.
2. **List the top risks** and estimate each in half-days:

| Part | Usually forgotten? |
|---|---|
| set-up: data, access, environment | yes |
| design and build | no |
| run and explore | no |
| **investigate failures** | yes; often the largest |
| **retest fixes, and what is next to them** | yes |
| waiting for builds and environments | yes |

3. **Check against your last three similar pieces,** not a share of development time.
4. **Give a range and the one thing that moves it most.** "Three to six days. Six if the payment sandbox is as slow as in May."
5. **Offer options:**

```
A  1 day    top 2 risks. Not covered: refunds, load, older phones.
B  3 days   top 5 and one exploratory session. Not covered: load.
C  6 days   B, plus load at last year's peak.
My advice: B, then 10% of users while we do C.
```

6. **Update when you learn.** The first bug in an area changes the estimate for that area.

## When the date is fixed

Cut whole risks from the bottom of the list, name them, and have the owner of the risk say yes. Cutting a little of everything
gives you a thin layer that catches nothing.

## Project risks

A missing environment, one person who knows the mainframe, a vendor sandbox that is down on Fridays: these are not product
risks, but they decide the date. List them separately, with what you will do if they happen.

**Deeper:** `automate-or-not.md`, `../../../wiki/work.md`.
