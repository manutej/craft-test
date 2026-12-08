# Security, for test engineers

**Read when** a feature touches identity, money, personal data, uploads or outside input. Only on systems you are cleared to
test. This is everyday testing; it does not replace a specialist review.

## Seven questions for every feature

0. **What shows?** Old pages, admin paths, source maps, version banners, API docs, file listings.
1. **As nobody:** does every route refuse without a session? Try the API, not the page.
2. **As someone else:** change every id in path, query, body and header.
3. **As a lower role:** call the admin action directly. Hiding a button is not a permission.
4. **Out of order:** skip the payment step, replay an old request, use an expired link, reuse a one-time code.
5. **Strange input:** is it stored, shown, logged or run? Check the place where it is *shown*, not where it was typed.
6. **Too much:** a thousand login attempts, a 2 GB upload, page size of a million.
7. **What leaks:** error details, "this email exists", secrets in logs, personal data in URLs, internal ids.

## Privacy and proof

Do we collect only what we need? Is it gone when it should be? Can we say **who** did what, **when**, and could they deny it? Try to act without
leaving a trace, and try to edit the trace.

## Keep as automated checks

- The permission grid (`../../service-testing/references/api.md`), deny by default.
- Two tenants in every fixture, so a leak has somewhere to show.
- Logout, password change and role removal end existing sessions.
- Cookies and headers on one page of each kind.
- Dependency, secret and static scans in CI. A finding needs an owner and a date, not a suppression.

## Reporting

Report privately, to the right person, with the smallest proof. Do not collect data to make the point. Do not put live
secrets or other people's data in the ticket. Say who can do it, what they gain, and what they need first.

## When to bring in a specialist

New login or cryptography, payment flows, file parsing, anything multi-tenant, a new public API, anything involving AI
agents with tools. OWASP's testing guide and ASVS [S49] are the fuller lists.

**Deeper:** `../../../wiki/quality-attributes.md`.
