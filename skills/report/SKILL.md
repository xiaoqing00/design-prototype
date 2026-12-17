---
name: report
description: Produces a shareable Design Buddy compliance report — scorecards for WCAG 2.2 AA, DSS and SGDS, a findings register, the full WCAG criteria matrix, DSS checklist, and before/after when fixes were made. Use when the user asks for a "compliance report", "audit report", "report for the team", "accessibility statement draft", "remediation tracker", or wants verify results in a document to share or export.
---

# Compliance report

## 1. Gather
Use findings from `verify` (and `fix`, if run) in this conversation. If none exist, run verify first. Read [buddy-rulebook](../buddy-rulebook/SKILL.md) for scoring and severity.

## 2. Choose the output
- Default: a **document** the user can share and export to PDF or Word (use Claude's own document type when available).
- If the user wants to track remediation: also a **spreadsheet** with one row per finding (Status, Owner, Due date columns).
- Use the format the user names, if they name one.

## 3. Structure

1. **Title block**: service / page name, date, screens checked, input types, rulebook version (v1.1), DSS profile (High Impact / Others), whether the SS 618 OA checks applied, and checked by "Design Buddy (AI-assisted pre-implementation check)".
2. **Summary** — verdict (Ready for handoff / Ready with fixes / Not ready); counts by severity; scorecard:

   | Rule set | Score | Pass | Fail | N/A | Not testable |
   |---|---|---|---|---|---|
   | INTL: WCAG 2.2 AA | | | | | |
   | SG: DSS (non-WCAG) | | | | | |
   | SG: SS 618 older adults (OA, advisory) | | | | | |
   | SGDS v3 | | | | | |
   | UX heuristics | | | | | |

3. **Priority fixes** — top 5, each with who it affects and what it blocks.
4. **Findings register** — #, Severity, Rule, Screen/Location, Evidence, Recommendation, Evidence level, Status.
5. **WCAG 2.2 AA matrix**: all 55 criteria (plus the WU-3/WU-4 DSS AAA items) with DSS ID, profile level and status. Use intl/wcag22-aa.md as the row list so nothing is skipped.
6. **DSS checklist**: BD, TL, and TX if transactional, with profile level, status and evidence.
6a. **Older adults (SS 618 themes)**: OA-1 to OA-10 with status, labelled "Buddy interpretation (SS 618 themes)".
7. **Before / after** — only if `fix` ran: finding, before, after, change.
8. **Process items to confirm** — UU-1, UU-2, PR controls, TL-1, and anything needing agency values.
9. **Sources**: list the standards and versions used, copied from the rulebook's references/sources.md (WCAG 2.2 dated version, DSS catalog and SSP dates, SS 618:2016, SGDS version).
10. **Limitations**: state plainly: AI-assisted pre-implementation design check, not a certified audit or DSS sign-off; items marked Not testable need the built product; recommend automated scanning (e.g. Oobee), manual screen-reader testing (NVDA, VoiceOver, TalkBack) and usability testing with representative users, including persons with disabilities.

## 4. Rules
- Every number in the scorecard must come from counting the findings and matrix rows — compute it, don't estimate.
- Never mark a Not testable item as Pass.
- Use only dummy or user-provided data; don't add real personal data.
