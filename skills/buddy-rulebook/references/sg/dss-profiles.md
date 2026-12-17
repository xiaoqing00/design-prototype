# DSS profiles: which level each control has for each kind of service

Sources (see ../sources.md):
- Digital Services (High Impact) SSP — https://info.standards.tech.gov.sg/ssp/dss-high/
- Digital Services (Others) SSP — https://info.standards.tech.gov.sg/ssp/dss-others/
- Profile level meanings — GovTechSG/tech-standards README (IM8 Reform), https://github.com/GovTechSG/tech-standards

Both SSP pages show "Last updated on 19 October 2026" in the body and "30 November 2026" in the footer (retrieved 16 December 2026). Both list all 92 DSS controls; only the profile levels differ.

## 1. Pick the profile
Ask the user once, or read it from context:

| Profile | Applies to |
|---|---|
| **High Impact** | Digital services with at least 1 million visits per year (WOGAA statistics) |
| **Others** | Digital services with fewer than 1 million visits per year (WOGAA statistics) |

If unknown, use **High Impact**. It is the stricter profile, and a design usually outlives its first traffic estimate. Say which profile you used.

## 2. Level meanings
From the IM8 Reform repository: **Level 0** = must-have, **Level 1** = should-have (strongly recommended), **Level 2** = good-to-have (best practice). The SSP pages show the level per control but don't define it, so Design Buddy uses the IM8 Reform definitions.

## 3. Levels by control

| Control | High Impact | Others |
|---|---|---|
| PR-2, TL-3, TL-5 | **0** | **0** |
| BD-3, BD-4, BD-5 | 2 | 2 |
| TX-3, TX-4, TX-5, TX-15 | 2 | 2 |
| WP-4 Live Captions, WP-5 Audio Description, WP-9 Display Orientation, WP-15 Images of Text | 1 | 2 |
| WO-3 Character Key Shortcuts, WO-11 Multiple Ways, WO-14 Simple Pointer Alternatives, WO-15 Pointer Cancellation | 1 | 2 |
| WU-3 Unusual Words | 1 | 2 |
| **All other controls** (UU, the rest of BD/TX/PR/TL, WP, WO, WU, WR) | 1 | 1 |

## 4. How the level changes severity
Apply this after rating with ../severity.md:
- **Level 0** fail → always **Critical**.
- **Level 1** fail → rate normally (Critical or Major).
- **Level 2** fail → cap at **Minor**, unless it also fails a WCAG A/AA criterion. WCAG A/AA fails stay at least Major whatever the DSS level: for example WP-15 Images of Text is WCAG 1.4.5 AA, so it stays Major.

Show the profile and level in every finding's rule column, e.g. "1.4.5 / WP-15 (Others L2)".
