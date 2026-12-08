# Service testing: what is known

| Claim | Confidence | Source |
|---|---|---|
| Contract tests suit teams that control both ends; they are a poor fit where the other side will not take part | high (from Pact's own documentation) | [S27] |
| Contract tests do not replace the provider's functional tests | high | [S27] |
| Many serious distributed failures are reproducible on small set-ups | medium | [S13] |
| A seam can pass every check on both sides and still be wrong: CrowdStrike's validator expected 21 inputs, the integration code supplied 20, and earlier content used a wildcard in field 21 | high (the company's own report) | [S01] |
| The same shape appears in the Mars Climate Orbiter: units differed across an interface | high (well documented; not re-read for this version) | [S40] |

## Where people disagree

1. **Consumer-driven or provider-driven contracts.** Consumer-driven shows what is really used, and needs cooperation.
   Schema-first is simpler and says nothing about meaning. Many teams need a schema for shape *and* a few consumer examples.
2. **Real dependencies or virtual ones.** Virtual services are fast and can fail on command. They also drift. Use them for
   failures and have a scheduled check against the real thing.
3. **403 or 404 for someone else's record.** Either is fine. Deciding is not optional.

## Use it

`skills/service-testing/SKILL.md` · related: [composition](composition.md), [levels](levels.md)
