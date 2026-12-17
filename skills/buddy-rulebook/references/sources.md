# Sources and versions — Rulebook v1.1

All sources retrieved 16–17 December 2026. When a source updates, change the file it feeds, update this table, and bump the rulebook version in ../SKILL.md.

## INTL — international standards
| Source | Version used | URL | Feeds |
|---|---|---|---|
| WCAG 2.2 (W3C Recommendation) | 2.2, dated version of 12 December 2024 (first published 5 October 2023) | https://www.w3.org/TR/WCAG22/ (dated: https://www.w3.org/TR/2024/REC-WCAG22-20241212/) | intl/wcag22-aa.md |
| WCAG 3.0 | Working Draft only, not a standard; not used | https://www.w3.org/TR/wcag-3.0/ | — (watch) |

## SG — Singapore Government and national standards
| Source | Version used | URL | Feeds |
|---|---|---|---|
| DSS control catalog (IM8) | Site footer "last updated 30 November 2026"; 92 controls in 9 families | https://info.standards.tech.gov.sg/control-catalog/dss/ | sg/dss-controls.md, intl/wcag22-aa.md (DSS IDs) |
| DSS SSP — Digital Services (High Impact) | Page "last updated 19 October 2026" | https://info.standards.tech.gov.sg/ssp/dss-high/ | sg/dss-profiles.md |
| DSS SSP — Digital Services (Others) | Page "last updated 19 October 2026" | https://info.standards.tech.gov.sg/ssp/dss-others/ | sg/dss-profiles.md |
| IM8 Reform catalog (GovTechSG/tech-standards) | Catalog version 2025.05.13 (last commit 2 September 2025) | https://github.com/GovTechSG/tech-standards | sg/im8-notes.md, sg/dss-profiles.md (level meanings) |
| IM8 overview (GovTech developer portal) | Current page | https://www.developer.tech.gov.sg/guidelines/standards-and-best-practices/instruction-manual-for-ict-ss-management | sg/im8-notes.md |
| SS 618 — UI design for older adults | SS 618:2016 (latest listed edition) | https://www.singaporestandardseshop.sg/Product/SSPdtDetail/28b094be-a282-4c85-bdab-95d0afa6c4d8 | sg/ss618-older-adults.md (themes only; paid standard) |
| DSS infographic (DSS aligns with WCAG and SS 618) | Current PDF | https://www.developer.tech.gov.sg/assets/img/dss_infographics.pdf | sg/ss618-older-adults.md |
| MDDI reply on public officers' use of AI tools | 2026 | https://www.mddi.gov.sg/newsroom/mddi-s-response-to-pq-on-use-of-ai-tools-to-support-crafting-of-civil-service-responses-to-residents/ | sg/im8-notes.md |

## SGDS — Singapore Government Design System
| Source | Version used | URL | Feeds |
|---|---|---|---|
| `@govtechsg/sgds-web-component` | 3.34.0 (latest on npm, published 16 December 2026) | https://www.npmjs.com/package/@govtechsg/sgds-web-component | sgds/sgds-rules.md, bundled sgds-* skills, build_sgds_css.sh |
| SGDS repository and agent skills (MIT) | v3.34.0 | https://github.com/GovTechSG/sgds-web-component | bundled sgds-* skills |
| SGDS UI Kit (Figma) | Community file, key ODMmF73pUDBrtH3sNjMM5U | https://www.figma.com/design/ODMmF73pUDBrtH3sNjMM5U/ | sgds/sgds-rules.md (S2.3, S3.7) |
| SGDS documentation site | v3 | https://www.designsystem.tech.gov.sg/ | background |

## UX — usability and content
| Source | Version used | URL | Feeds |
|---|---|---|---|
| Nielsen's 10 usability heuristics | 1994, updated 2020 | https://www.nngroup.com/articles/ten-usability-heuristics/ | ux/ux-heuristics.md (H1–H10) |
| SGDS writing guidance (bundled `sgds-writing` skill) | v3.34.0 | bundled | ux/ux-heuristics.md (C rules), sgds/sgds-rules.md S5 |

## Tools referenced
| Tool | URL |
|---|---|
| Oobee (GovTech automated accessibility testing), described on GovTech's accessible-services page | https://www.tech.gov.sg/about-us/what-we-do/govtech-role-in-digital-transformation-for-the-public-sector/accessible-and-inclusive-digital-services/ |
| OutSystems Developer Cloud (ODC) | OutSystems official documentation (check your tenant's version) |
