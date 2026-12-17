---
name: buddy-rulebook
description: The shared rulebook for Design Buddy, grouped as INTL (WCAG 2.2 AA), SG (Digital Service Standards and profiles under IM8, SS 618 older-adult design, IM8 notes), SGDS (SGDS v3 rules) and UX (heuristics, content, forms), plus severity and sources. Read when any Design Buddy skill (verify, fix, report, code, odc-handoff) needs the rules, or when the user asks "what are the rules", "which DSS control", "is this WCAG 2.2", "SS 618", "older adults", "severity", "sources", or about the rulebook version.
---

# Design Buddy Rulebook

**Rulebook version: 1.1 (December 2026).** Print this version on every report and every handoff so readers know which rules a design was checked against. Every source, with its version and URL, is in [references/sources.md](references/sources.md). When a report cites a rule, the source must be traceable through that file.

This is the single source of truth for every Design Buddy skill. Never check against rules from memory when a rule here covers it. When this rulebook and a newer official source disagree, follow the official source and flag the gap to the user so the rulebook owner can update it.

## Rule categories

| Category | Reference | Rule IDs | Use for |
|---|---|---|---|
| **INTL** | [intl/wcag22-aa.md](references/intl/wcag22-aa.md) | WCAG SC numbers (55 A/AA criteria) | Accessibility (WCAG 2.2, 12 Dec 2024 version) |
| **SG** | [sg/dss-controls.md](references/sg/dss-controls.md) | BD, TL, TX, PR, UU | Digital Service Standards (non-WCAG controls) |
| **SG** | [sg/dss-profiles.md](references/sg/dss-profiles.md) | Profile levels 0/1/2 | Which level each DSS control has: High Impact (≥1M visits/yr) or Others |
| **SG** | [sg/ss618-older-adults.md](references/sg/ss618-older-adults.md) | OA-1 to OA-10 | Older-adult design, based on SS 618:2016 themes (Advisory by default) |
| **SG** | [sg/im8-notes.md](references/sg/im8-notes.md) | — | IM8 context, AI-use rules, security catalog pointer |
| **SGDS** | [sgds/sgds-rules.md](references/sgds/sgds-rules.md) | S1 to S5 | Design system use, tokens, mandatory components (SGDS 3.34.0) |
| **UX** | [ux/ux-heuristics.md](references/ux/ux-heuristics.md) | H, C, F | Usability, content and forms |
| — | [severity.md](references/severity.md) | — | Rating every finding |
| — | [sources.md](references/sources.md) | — | Versions and URLs of every source |

For SGDS component APIs, token names, utilities, layouts and templates, read the bundled GovTech SGDS skills, starting at **[sgds-workflow](../sgds-workflow/SKILL.md)**. Those skills are authoritative for *how* SGDS works; `sgds/sgds-rules.md` here only says *what to check*.

## Standards position

- The DSS control catalog incorporates WCAG Levels A and AA, including the WCAG 2.2 additions (focus not obscured, 24×24 px targets, consistent help, redundant entry, accessible authentication). So Design Buddy targets **WCAG 2.2 AA**.
- The DSS also includes two WCAG AAA items (WU-3 Unusual Words, WU-4 Abbreviations). Check both.
- **Profile first:** before rating DSS findings, decide the profile (High Impact or Others) with sg/dss-profiles.md. If unknown, use High Impact.
- **SS 618** checks (OA) apply when users include older adults, which is the default for citizen-facing services. They are Advisory unless the project requires SS 618.
- The WCAG-to-DSS ID mapping in intl/wcag22-aa.md is Design Buddy's own: the DSS catalog lists control titles without WCAG numbers. Label it "Buddy mapping" in reports.
- Rule IDs in findings carry their category, e.g. "INTL 1.4.3 / SG WP-13 (High L1)", "SG OA-4", "SGDS S3.1", "UX H9".

## Honesty rules for every skill

1. A Design Buddy result is a **pre-implementation design check**, never a certified accessibility audit or DSS sign-off. Say so in every report.
2. Mark each check by evidence level: **Verified** (seen in code or Figma data), **Visual** (judged from an image), or **Not testable here** (needs a live build, assistive technology or real users). Never mark a "Not testable" item as Pass.
3. Recommend automated scanning of the built product (for example GovTech's Oobee), manual screen-reader testing before release, and usability testing with representative users (DSS UU-2), including older adults when OA checks apply.
4. Use dummy data only. Remind the user not to paste classified or sensitive data, real citizen data or internal system details, in line with IM8 and their agency's AI-use policy (sg/im8-notes.md).
5. Never reproduce text from paid standards (SS 618). Use the themes and Buddy checks only.
