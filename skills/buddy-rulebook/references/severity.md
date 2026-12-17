# Severity and scoring

## Severity levels

| Level | Label | Meaning | Examples |
|---|---|---|---|
| Critical | 🔴 Critical | Blocks a task for some users, or breaks a mandatory DSS/SGDS requirement | Form field with no accessible name; keyboard trap in modal; text contrast 2.8:1 on body copy; missing Official Government Banner on a .gov.sg page; no success/failure message after submission |
| Major | 🟠 Major | Causes significant difficulty or a clear non-conformance that has a workaround | Focus indicator too faint; targets 20×20 px with no spacing; error message not linked to field; hardcoded colours instead of SGDS tokens; custom component where an SGDS component exists |
| Minor | 🟡 Minor | Friction, inconsistency, or best practice | Inconsistent button labels; heading levels skip once with no impact; copy could be plainer |
| Advisory | ⚪ Advisory | AAA or nice-to-have, not required | 44×44 targets (2.5.5 AAA); enhanced focus appearance (2.4.13 AAA) |

Rules of thumb:
- A failed WCAG A/AA criterion is at least **Major**; it is **Critical** when it fully blocks a user group from completing the task.
- A missing mandatory SGDS element (banner, masthead, footer) or missing DSS transaction control on a transactional page is **Critical**.
- Never rate something higher just because it is easy to spot, or lower because it is hard to fix.

## Status values

`Pass` · `Fail` · `N/A` · `Not testable here` · `Needs review` (evidence is ambiguous — explain why)

## Scores

For each rule set, score = Pass ÷ (Pass + Fail) × 100, excluding N/A and Not testable. Always show the counts beside the percentage (for example "WCAG 2.2 AA: 82% — 41 pass, 9 fail, 5 not testable"), because a percentage alone hides how much was not checked.

Overall verdict:
- **Ready for handoff** — 0 Critical, 0 Major
- **Ready with fixes** — 0 Critical, some Major with an agreed fix plan
- **Not ready** — any Critical
