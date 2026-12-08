# Exploratory sessions

**Read when** you are about to explore, alone, with others, or with an agent.

## Charters

Too wide: *Test checkout.* Too narrow: *Check that code SAVE10 gives 10%.* (That is a check; automate it.)

> Explore **changing the cart during payment**
> with **two tabs, Back, and a slow network**
> to discover **wrong charges or lost orders**.

## Ways in, when you have no ideas

| Tour | Do |
|---|---|
| Money | follow every place an amount appears; do they agree? |
| Interrupt | stop half-way through everything |
| Claims | check every sentence of the help page and the sales page |
| Oldest | use the oldest account, oldest data, oldest device |
| Greedy | ask for the most: longest, largest, all at once |
| Undo | reverse every action |
| Neighbour | use what sits next to the change |
| Newcomer | read nothing, know nothing |
| Villain | get something for free |

## Notes

```
CHARTER  Change the cart during payment, two tabs, slow network → wrong charges
BUILD    2f3c9a1, staging, Chrome 2 tabs, 400 ms delay      START 10:05   LENGTH 75 min
10:12  tab A pays while tab B removes the mug → charged for mug, order shows tea only   BUG?
10:20  same without delay → fine. Timing.
10:31  coupon stays after its item is removed                                            BUG?
10:50  ? what if the price changes meanwhile. No way to change it in staging             BLOCKED
NOT REACHED  guest checkout, refunds
```

## Debrief, ten minutes

What did you see? What worries you? What stopped you? What would you do with another hour? Which finding becomes an
automated check? Which changes the risk map?

Roughly half the time spent testing, rather than setting up or writing, is healthy. If it is far less, fix the set-up.

**Deeper:** `investigating.md`, `../../../wiki/exploration.md`.
