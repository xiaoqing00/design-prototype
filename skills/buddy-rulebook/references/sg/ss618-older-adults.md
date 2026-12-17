# SS 618 — user interface design for older adults

**Standard:** SS 618:2016, *Guidelines on user interface design for older adults* (Singapore Standard). Latest edition listed on the Singapore Standards eShop as of December 2026: https://www.singaporestandardseshop.sg/Product/SSPdtDetail/28b094be-a282-4c85-bdab-95d0afa6c4d8

**Status in Design Buddy:** **Advisory**, unless the user's agency or project says it is required. The DSS states that it aligns with SS 618 (DSS infographic, https://www.developer.tech.gov.sg/assets/img/dss_infographics.pdf), but the DSS control catalog has no SS 618 control IDs.

**Copyright:** SS 618 is a paid standard. This file does **not** contain its text or clause numbers. The checks below are Design Buddy's own, built from public descriptions of the standard's scope:
- the eShop overview: senior-friendly interface design principles, with examples; not intended for older adults with severe impairments
- SPRING Singapore launch coverage (March 2017): readable font size, colour and contrast, presentation of information, senior-friendly designs and features, negative examples, easy-to-operate components and navigation, and care with time-based content such as auto-scrolling or auto-updating content

Label these checks "Buddy interpretation (SS 618 themes)" in reports. If the team has a licensed copy, the rulebook owner can add clause references in the last column. Don't paste the standard's text into the rulebook.

## When to apply
Apply the **OA** checks when the service's users include older adults. For most citizen-facing gov.sg services, assume they do. Skip them only for clearly internal or specialist tools, and say so.

## OA checks

| ID | Theme | Check | Related rules | SS 618 clause (licensed copy) |
|---|---|---|---|---|
| OA-1 | Text size | Body text at least 16 px (SGDS default), with no important text below 14 px; nothing breaks at 200% zoom | WCAG 1.4.4 | |
| OA-2 | Colour and contrast | Aim for 7:1 on body text where possible (WCAG AAA 1.4.6), never below 4.5:1; no light-grey text for key information | WCAG 1.4.3, 1.4.6 | |
| OA-3 | Presentation of information | One main task per screen; short paragraphs; key information first; no dense tables on mobile | DSS BD-4, TX-3 | |
| OA-4 | Time-based content | No auto-advancing carousels, auto-scrolling or auto-updating content; generous session timeouts with a clear warning and an easy extension | WCAG 2.2.1, 2.2.2 | |
| OA-5 | Easy operation | Recommend targets of 44×44 px or larger for primary actions (above the 24×24 AA minimum); avoid gestures, drag and double-tap; clear spacing between destructive and primary actions | WCAG 2.5.8, 2.5.5 (AAA), 2.5.7 | |
| OA-6 | Navigation | Shallow, predictable navigation; a visible "back" and "home"; breadcrumbs on deep pages; no hidden hamburger-only navigation on desktop | WCAG 3.2.3, 2.4.5 | |
| OA-7 | Labels and icons | Icons always come with text labels; plain words, not jargon or abbreviations | DSS WU-3, WU-4 | |
| OA-8 | Feedback and recovery | Clear confirmation after every action; easy undo or edit; errors explained in plain language | WCAG 3.3.1, 3.3.3, 3.3.4 | |
| OA-9 | Help | Help and contact options, including a phone or assisted channel, easy to find on every page | DSS BD-9, WCAG 3.2.6 | |
| OA-10 | Trust and safety | Clear official-government cues (masthead), and plain warnings about scams and about never sharing OTPs or Singpass credentials | DSS TL-3 | |

## Severity
OA findings are **Advisory** by default. When a project adopts SS 618 as a requirement, rate them **Minor** or **Major** using ../severity.md. Any OA finding that also fails a WCAG A/AA criterion keeps that criterion's severity.
