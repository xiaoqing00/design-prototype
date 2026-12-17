# WCAG 2.2 Level A + AA checklist (55 criteria) with DSS IDs

Source: WCAG 2.2, W3C Recommendation, dated version 12 December 2024. Latest: https://www.w3.org/TR/WCAG22/ · Dated: https://www.w3.org/TR/2024/REC-WCAG22-20241212/. 4.1.1 Parsing is removed in 2.2 and is not checked.
DSS levels per service type are in [../sg/dss-profiles.md](../sg/dss-profiles.md).
DSS column = Buddy mapping to the DSS control catalog titles (confirm against the catalog if in doubt).

"How to check" says what each input type can show:
- **IMG** = screenshot / image (visual judgement only)
- **HTML** = HTML/CSS source or a rendered page
- **FIG** = Figma data (layers, sizes, variables, prototype links)

## 1. Perceivable

| SC | Name | Lvl | DSS | What to check | Testable from |
|---|---|---|---|---|---|
| 1.1.1 | Non-text Content | A | WP-1 | Meaningful images have alt text; decorative images `alt=""`; icon-only buttons have accessible names | HTML, FIG (annotations); IMG = Not testable |
| 1.2.1 | Audio-only and Video-only (Prerecorded) | A | WP-3 | Transcript or alternative provided | HTML |
| 1.2.2 | Captions (Prerecorded) | A | WP-2 | Videos with audio have captions | HTML |
| 1.2.3 | Audio Description or Media Alternative (Prerecorded) | A | WP-3 | Audio description or full text alternative | HTML |
| 1.2.4 | Captions (Live) | AA | WP-4 | Live media has captions | Not testable here (design intent only) |
| 1.2.5 | Audio Description (Prerecorded) | AA | WP-5 | Audio description for video | HTML |
| 1.3.1 | Info and Relationships | A | WP-6 | Headings use h1–h6, lists use list markup, tables have headers, labels bound to inputs, groups use fieldset/legend | HTML; FIG/IMG = Visual |
| 1.3.2 | Meaningful Sequence | A | WP-7 | DOM order matches visual reading order | HTML |
| 1.3.3 | Sensory Characteristics | A | WP-8 | Instructions don't rely only on shape, colour, size, location or sound ("click the green button") | All |
| 1.3.4 | Orientation | AA | WP-9 | Works in portrait and landscape | HTML |
| 1.3.5 | Identify Input Purpose | AA | WP-10 | Personal-data fields have correct `autocomplete` (name, email, tel, address…) | HTML |
| 1.4.1 | Use of Color | A | WP-11 | Colour is not the only way to show status, errors, links or required fields | All |
| 1.4.2 | Audio Control | A | WP-12 | Auto-playing audio >3s can be paused or muted | HTML |
| 1.4.3 | Contrast (Minimum) | AA | WP-13 | Text ≥ 4.5:1; large text (≥ 24px, or ≥ 18.66px bold) ≥ 3:1 | All (compute ratios) |
| 1.4.4 | Resize Text | AA | WP-14 | Text resizes to 200% without loss of content or function | HTML |
| 1.4.5 | Images of Text | AA | WP-15 | No text rendered as images (except logos) | All |
| 1.4.10 | Reflow | AA | WP-16 | No 2D scrolling at 320 CSS px width (except data tables, maps) | HTML; FIG if mobile frame exists |
| 1.4.11 | Non-text Contrast | AA | WP-17 | UI component boundaries, focus indicators, icons and chart parts ≥ 3:1 against adjacent colours | All |
| 1.4.12 | Text Spacing | AA | WP-18 | No loss of content with line-height 1.5, paragraph spacing 2×, letter 0.12em, word 0.16em | HTML |
| 1.4.13 | Content on Hover or Focus | AA | WP-19 | Tooltips/popovers dismissible (Esc), hoverable, persistent | HTML |

## 2. Operable

| SC | Name | Lvl | DSS | What to check | Testable from |
|---|---|---|---|---|---|
| 2.1.1 | Keyboard | A | WO-1 | Every function works with keyboard; no click-only `div`s | HTML |
| 2.1.2 | No Keyboard Trap | A | WO-2 | Focus can always leave a component (modals trap focus only while open and close with Esc) | HTML |
| 2.1.4 | Character Key Shortcuts | A | WO-3 | Single-key shortcuts can be turned off or remapped | HTML |
| 2.2.1 | Timing Adjustable | A | WO-4 | Session timeouts warn and allow extension (≥ 20s to respond) | HTML, FIG (flow) |
| 2.2.2 | Pause, Stop, Hide | A | WO-5 | Carousels/animations > 5s can be paused | All |
| 2.3.1 | Three Flashes or Below Threshold | A | WO-6 | Nothing flashes > 3 times per second | HTML |
| 2.4.1 | Bypass Blocks | A | WO-7 | Skip link to main content; landmarks (`header`, `nav`, `main`, `footer`) | HTML |
| 2.4.2 | Page Titled | A | WO-8 | Unique descriptive `<title>` ("Step 2 of 4: Your details – Service name – Agency") | HTML |
| 2.4.3 | Focus Order | A | WO-9 | Tab order follows logical reading order | HTML |
| 2.4.4 | Link Purpose (In Context) | A | WO-10 | Link text makes sense in context; no bare "click here" / "read more" | All |
| 2.4.5 | Multiple Ways | AA | WO-11 | More than one way to find pages (nav + search or sitemap) — multi-page sites | HTML, FIG |
| 2.4.6 | Headings and Labels | AA | WO-12 | Headings and labels describe topic or purpose | All |
| 2.4.7 | Focus Visible | AA | WO-13 | Visible focus indicator on every focusable element | HTML; FIG if focus states designed |
| 2.4.11 | Focus Not Obscured (Minimum) | AA | WO-13 | Focused element not entirely hidden by sticky header/footer, cookie banner, chat widget | HTML |
| 2.5.1 | Pointer Gestures | A | WO-14 | Multipoint/path gestures (pinch, swipe) have single-pointer alternative | All |
| 2.5.2 | Pointer Cancellation | A | WO-15 | Actions fire on up-event, can be aborted | HTML |
| 2.5.3 | Label in Name | A | WO-16 | Accessible name contains the visible label text | HTML |
| 2.5.4 | Motion Actuation | A | WO-17 | Shake/tilt functions have UI alternative and can be disabled | HTML |
| 2.5.7 | Dragging Movements | AA | WO-14 | Drag-to-reorder, sliders, drag-upload have click/tap alternative | All |
| 2.5.8 | Target Size (Minimum) | AA | WO-18 | Pointer targets ≥ 24×24 CSS px, or spaced so a 24px circle around each doesn't overlap another. Exceptions: inline text links, equivalent control elsewhere, browser default, essential | All (measure) |

## 3. Understandable

| SC | Name | Lvl | DSS | What to check | Testable from |
|---|---|---|---|---|---|
| 3.1.1 | Language of Page | A | WU-1 | `<html lang="en">` (or correct language) | HTML |
| 3.1.2 | Language of Parts | AA | WU-2 | Passages in other languages (Malay, Chinese, Tamil) marked with `lang` | HTML |
| 3.1.3 | Unusual Words *(WCAG AAA, DSS required)* | AAA | WU-3 | Jargon and gov terms explained or linked | All |
| 3.1.4 | Abbreviations *(WCAG AAA, DSS required)* | AAA | WU-4 | Abbreviations expanded on first use (e.g. "Central Provident Fund (CPF)") | All |
| 3.2.1 | On Focus | A | WU-5 | Focusing doesn't trigger context change | HTML |
| 3.2.2 | On Input | A | WU-6 | Changing a field doesn't auto-submit or navigate without warning | HTML, FIG (flow) |
| 3.2.3 | Consistent Navigation | AA | WU-7 | Nav in same order across pages | FIG, HTML (multi-page) |
| 3.2.4 | Consistent Identification | AA | WU-8 | Same function = same label/icon everywhere | All |
| 3.2.6 | Consistent Help | A | WU-9 | Help/contact mechanism in the same relative place on every page (also DSS BD-9) | All (multi-page) |
| 3.3.1 | Error Identification | A | WU-10 | Errors described in text and the field identified (not colour only) | All |
| 3.3.2 | Labels or Instructions | A | — (see BD-7) | Every input has a visible label; format hints given (e.g. "DD/MM/YYYY") | All |
| 3.3.3 | Error Suggestion | AA | WU-11 | Error messages say how to fix ("Enter a 6-digit postal code") | All |
| 3.3.4 | Error Prevention (Legal, Financial, Data) | AA | WU-12 | Review/confirm step, or reversible, or checked, before submitting legal/financial/data transactions | FIG, HTML (flow) |
| 3.3.7 | Redundant Entry | A | WU-13 | Don't make users re-enter info already given in the same process (pre-fill or allow selecting; also DSS TX-6) | FIG, HTML (flow) |
| 3.3.8 | Accessible Authentication (Minimum) | AA | WU-14 | No cognitive test (memorise, transcribe, puzzle) to log in unless an alternative exists; allow paste and password managers; Singpass login usually satisfies this | HTML, FIG |

## 4. Robust

| SC | Name | Lvl | DSS | What to check | Testable from |
|---|---|---|---|---|---|
| 4.1.2 | Name, Role, Value | A | WR-1 | Custom controls expose name, role, state (`aria-expanded`, `aria-checked`…); prefer native elements or `<sgds-*>` components | HTML |
| 4.1.3 | Status Messages | AA | WR-2 | Toasts, "saved", result counts, inline errors announced via `role="status"`/`aria-live` without moving focus | HTML |

## AAA items in 2.2 (Advisory only)
2.4.12 Focus Not Obscured (Enhanced) · 2.4.13 Focus Appearance · 2.5.5 Target Size (Enhanced, 44×44) · 3.3.9 Accessible Authentication (Enhanced)

## Contrast quick method
Relative luminance L = 0.2126R + 0.7152G + 0.0722B (linearised sRGB). Ratio = (L1 + 0.05) / (L2 + 0.05). When code is available, compute with a script rather than estimating. When only an image is available, sample colours and mark the result **Visual**.
