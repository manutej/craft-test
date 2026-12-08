# How this wiki is made and kept

Read when you add a discipline, question a claim, or want the plugin to get better with use.

## The generator

One prompt made every skill here. Give it a testing discipline and it returns a skill, its playbooks and its wiki page.

```xml
<task>Turn one testing DISCIPLINE into nested guidance a senior test engineer would accept.</task>
<inputs>
  DISCIPLINE : str            what is practised
  FAILURE    : list[str]      what goes wrong when it is missing (real episodes first)
  SOURCES    : list[source]   studies, standards, incident reports; each with status retrieved | secondary | recalled
  NEIGHBOURS : list[skill]    what already exists; never repeat it, link to it
</inputs>
<procedure>
  1. Name the decision this discipline informs. If there is none, stop.
  2. List the failures that get through without it. Each must be a bug someone could ship.
  3. Derive at most ten reflexes. Each must (a) change what is done, (b) be checkable in a diff, a plan or a run,
     (c) stop at least one listed failure. Give each an id.
  4. Red flags: what the failure looks like on the page.
  5. Split out every "how" longer than a few lines into a playbook with a "Read when" line.
  6. Put every "says who" in the wiki page: claim, confidence, source id, strongest disagreement, what is unknown.
  7. Attack it: one case where each reflex is wrong. Keep the exception or drop the reflex.
</procedure>
<output>SKILL.md (frontmatter, reflexes, red flags, one finding, Read-when table) · references/*.md · wiki/<topic>.md</output>
<checks>no number without a source id · no playbook unreachable from its skill · nothing said twice · plain words</checks>
```

`node scripts/validate.mjs` enforces the mechanical checks.

## Confidence

| Level | Means |
|---|---|
| **high** | several independent studies, or a theorem under stated conditions |
| **medium** | one good study, or wide and consistent practice |
| **low** | experience, a single company, a vendor |

## Keeping it alive

| When | Do | Where |
|---|---|---|
| A bug escapes | find the hole; add a line | your repository's `ESCAPES.md` |
| The same hole three times | change a reflex or a risk prompt | the skill |
| A reviewer calls a finding wrong | add the exception | the skill's tension table or wiki page |
| A new study matters | add a source; adjust confidence | `SOURCES.md`, then the page |
| Every six months | recheck `recalled` sources and tool names; delete what nobody uses | everywhere |

Change rules because of something that happened. A rule that nobody can connect to a failure should go.
