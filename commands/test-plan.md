---
description: Make a one-page, risk-first test plan for a story, feature or change, with sourced expected results and an honest "not testing" list.
argument-hint: "[story, issue, file or feature]"
---

# /test-plan

Subject: **$ARGUMENTS**

Use the `craft-test:test-lead` skill in **plan** mode and return its plan format, on one page.

1. Read the requirement and the public interface. Leave the implementation until the cases and expected values are written.
2. Name failures and who they hurt, then rank them. Include what happens when a dependency is slow, wrong or gone.
3. Work out each expected value and quote its source. If the requirement does not settle it, write `ASK` and both readings.
4. Give each check the cheapest level that can see the failure. If several parts are involved, use `craft-test:operadic-testing`.
5. Finish with the "not testing" list, the stop rule, and at most three questions for the product owner, the most valuable first.
