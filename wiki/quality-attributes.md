# Quality attributes: what is known

| Claim | Confidence | Source |
|---|---|---|
| Load generators that wait for each reply understate tail latency for public traffic | high (theory and repeated measurement) | [S28] |
| Automated accessibility tests find 57% of issues by count, in 16 of 50 WCAG 2.1 AA criteria | medium: large sample, but the tool vendor's own study | [S25] |
| Security does not compose: two secure parts can make an insecure whole | high (theorem; not re-read for this version) | [S51] |
| Error-handling code is where catastrophic failures come from | medium | [S13] |

## Where people disagree

1. **Open or closed load.** Open fits public traffic. Closed fits a fixed pool of workers or call-centre seats. Real traffic is
   partly both: people retry, and people leave. State which you assumed.
2. **Chaos in production.** It shows what staging cannot, and some teams should not do it yet. Alarms, a stop button and
   permission come first.
3. **57% or 30%?** It depends on whether you count issues or criteria. Quoting one without the other misleads.
4. **Performance checks on every merge.** Noise makes time-based gates fail at random. Gate on counts; trend the times.

## Boundaries

A checklist is not a penetration test, and a scan is not an accessibility audit. Where law, safety or large sums are involved, use
specialists.

## Use it

`skills/quality-attributes/SKILL.md` · related: [release](release.md)
