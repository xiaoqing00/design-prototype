---
name: verify
description: Checks a screenshot, image, HTML/CSS file, code snippet or Figma link against the Design Buddy rulebook (WCAG 2.2 AA, DSS/IM8, SGDS v3, UX heuristics) and returns prioritised findings. Use when the user says "verify", "check this design", "is this compliant", "audit this screen", "check a11y", "does this follow SGDS", "DSS check", or shares a screen and asks what's wrong.
---

# Verify a design

Produce a findings list for one or more screens, every finding tied to a rule ID from the rulebook.

## 1. Load the rules
Read [buddy-rulebook](../buddy-rulebook/SKILL.md) and the references it lists: INTL (wcag22-aa), SG (dss-controls, dss-profiles, ss618-older-adults), SGDS (sgds-rules), UX (ux-heuristics), severity and sources. Do not check from memory.

## 2. Identify the input and its limits
| Input | How to read it | Evidence level |
|---|---|---|
| Screenshot / image | View it with Read. Sample colours for contrast; estimate sizes from known element sizes (SGDS button height, 16px body text) | **Visual** |
| HTML / CSS / code | Run `python3 ${CLAUDE_PLUGIN_ROOT}/skills/verify/scripts/html_audit.py <file>` for static checks, then review the markup yourself for the rest | **Verified** for what the script and markup show |
| Figma link | Load the Figma design-to-code skill first if using `get_design_context`; also use `get_screenshot`, `get_metadata` and `get_variable_defs` to read sizes, instances and variables | **Verified** for sizes/variables/instances, **Visual** for the rest |
| Live URL | Not this skill — say that live scanning is a later Design Buddy phase; offer to check a saved HTML file or screenshot instead | — |

If no screen was supplied, ask for one. If it isn't obvious from context, ask once, in a single question:
- Is the page **transactional** (forms, payments, applications)? The TX controls only apply then.
- Is the service **High Impact** (≥ 1 million visits a year, per WOGAA) or **Others**? This sets the DSS profile levels. If unknown, use High Impact.
- Do the users include **older adults**? This is the default for citizen-facing services, and turns on the SS 618 OA checks.

Use the contrast helper for any colour pair you can read exactly:
`python3 ${CLAUDE_PLUGIN_ROOT}/skills/verify/scripts/html_audit.py --contrast "#hex1" "#hex2"`

## 3. Check in this order
1. **SGDS mandatory chrome**: sgds-rules S1 (masthead, mainnav brand, footer, container).
2. **INTL accessibility**: every row of intl/wcag22-aa.md. Mark each criterion Pass / Fail / N/A / Not testable here.
3. **SG DSS non-WCAG**: BD and TL always; TX on transactional pages; PR and UU go to "Process items to confirm". Then apply the profile levels from sg/dss-profiles.md to every DSS-linked finding.
4. **SG older adults**: the OA-1 to OA-10 checks from sg/ss618-older-adults.md, when they apply. Advisory unless the project requires SS 618.
5. **SGDS use**: S2 component-first, S3 tokens, S4 styling method. Look up names in the bundled sgds-components, sgds-theming and sgds-utilities skills before calling something wrong.
6. **UX**: heuristics H1–H10, content C1–C6, forms F1–F6.

## 4. Write each finding
| # | Severity | Rule (category + ID, e.g. "INTL 1.4.3 / SG WP-13 (High L1)", "SG OA-4", "SGDS S3.1", "UX H9") | Where | Evidence | Fix | Evidence level |

- **Where**: element, Figma layer name or line number.
- **Evidence**: measured value ("contrast 3.1:1, needs 4.5:1"; "target 20×20 px").
- **Fix**: concrete, using real SGDS components and tokens ("Use `<sgds-button variant="primary">`"; "Replace #888888 with `--sgds-color-subtle`" only after confirming the token exists).

## 5. Output
Lead with a one-line verdict from severity.md (Ready for handoff / Ready with fixes / Not ready) and counts by severity. Then the findings table, Critical first. Then **Not testable here** and **Process items to confirm**. End with: "This is a pre-implementation design check, not a certified audit. Rulebook v1.1, DSS profile: <High Impact / Others>. Sources: see rulebook sources.md." and offer the next step: `fix` to generate a corrected version, or `report` for a full compliance report.

Keep the reply readable: for a single screen, the table in chat is enough. For several screens or when the user wants something to share, hand over to the `report` skill.
