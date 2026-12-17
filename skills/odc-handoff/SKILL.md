---
name: odc-handoff
description: Packages a Design Buddy prototype for OutSystems Developer Cloud (ODC) developers — a theme stylesheet with SGDS tokens and compiled utilities, a script setup note, a screen-to-widget build map, acceptance criteria with accessibility and DSS checks, and the compliance baseline. Use when the user says "hand off to ODC", "OutSystems handoff", "package for developers", "dev handoff", or "prepare this for implementation in ODC".
---

# OutSystems ODC handoff

Turn an approved prototype into a package the ODC team can build from without re-deciding design or compliance details.

## 1. Inputs
- The prototype HTML from `code` (or fixed HTML from `fix`). If only a screenshot or Figma frame exists, build the prototype with `code` first.
- The latest `verify` result. If there are open Critical findings, say the design is **not ready** and offer `fix` first. Handoff can still go ahead if the user insists, with the open findings listed.
- Read [references/odc-integration.md](references/odc-integration.md) before writing the build map.

## 2. Build the theme stylesheet
Run the shared build script over **all** screens in the handoff, so the CSS covers every utility they use:

```bash
bash ${CLAUDE_PLUGIN_ROOT}/skills/code/scripts/build_sgds_css.sh <folder-with-all-screens> sgds-theme.css <pinned-sgds-version>
```

Name the version in the file header and the handoff. Developers paste this into the ODC app theme (see integration reference).

## 3. Write the handoff package
Deliver one handoff document (Claude's document type when available; otherwise markdown) plus the files.

1. **Overview** — service, screens, user story, SGDS version, rulebook version, verify verdict.
2. **Setup (once per app)** — theme CSS, Inter font, SGDS script, from odc-integration.md §1.
3. **Screen build map** — for each screen, a table:

   | Region / element | SGDS component or class | ODC widget | Attributes / props | Behaviour & events | Data binding |

   Mark each element **Web component** (HTML Element widget with an `sgds-*` tag) or **Native OSUI + SGDS tokens**, using the decision rules in odc-integration.md §3.
4. **Tokens used** — the `--sgds-*` tokens and `sgds:` classes on each screen, so developers never introduce hex values.
5. **Acceptance criteria** — per user story, Given/When/Then, and always include accessibility and DSS checks, for example:
   - "Given I submit with an empty required field, then focus moves to the error summary and each error links to its field (WCAG 3.3.1, 3.3.3; WU-10, WU-11)."
   - "The Official Government Banner is the topmost element on every screen (TL-3)."
   - "All interactive targets are at least 24×24 px (2.5.8; WO-18)."
6. **Compliance baseline** — verify verdict, scorecard and open items, and the **Not testable here** list that QA must test on the built app (keyboard, focus visibility and obscuring, screen reader announcements, reflow at 320px, 200% zoom, timeouts).
7. **Definition of done** — open Critical/Major findings fixed; automated scan of the built app (e.g. Oobee) clean or triaged; manual keyboard and screen-reader pass (NVDA + Chrome, VoiceOver + Safari or iOS); usability test with representative users (DSS UU-2); WOGAA tracking added for public services (PR-2).

## 4. Deliver
Send `sgds-theme.css`, the prototype HTML files and the handoff document. Say in one line which parts the ODC team should confirm in their own tenant (marked "Confirm in ODC" in the reference).
