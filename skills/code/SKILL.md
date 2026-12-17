---
name: code
description: Builds compliant HTML/CSS prototypes from a user story, brief, page description, sketch or screenshot using SGDS v3 web components (<sgds-*>), SGDS design tokens and sgds: utilities, meeting WCAG 2.2 AA and DSS by construction. Use when the user says "design this page", "build a prototype", "code this screen", "turn this user story into a page", "make an HTML version", or "generate the page in SGDS".
---

# Build a compliant prototype

Output: one self-contained, working HTML prototype (plus its built CSS) that a developer can reuse, which passes `verify` with zero Critical and zero Major findings.

## 1. Understand the request
- From the user story or brief, pull out: the user, the goal, the steps, the data collected, and whether it is **transactional** (applications, payments, bookings → DSS TX controls apply).
- Pick the app type from [sgds-getting-started](../sgds-getting-started/SKILL.md) Step 4: public-facing → simple app (`.sgds-container`); internal/dashboard → sidebar app (`.sgds-container-sidebar`).
- If something essential is missing (who the user is, what's collected), ask one question; otherwise state your assumptions at the top of the reply and proceed.
- Use realistic **dummy** data only (e.g. "Tan Ah Kow", "S1234567A"). Never put real citizen data in a prototype.

## 2. Build with SGDS
Follow the bundled GovTech skills — they are authoritative for names and APIs:
1. [sgds-workflow](../sgds-workflow/SKILL.md) for which skill to read when.
2. [sgds-components](../sgds-components/SKILL.md) — component-first: if an `<sgds-*>` exists, use it, with props exactly as documented in its reference file.
3. [sgds-templates](../sgds-templates/SKILL.md) / [sgds-blocks](../sgds-blocks/SKILL.md) for page structure; [sgds-forms](../sgds-forms/SKILL.md) for any `<form>`; [sgds-utilities](../sgds-utilities/SKILL.md) for spacing/layout; [sgds-writing](../sgds-writing/SKILL.md) for copy.

Start from [references/page-skeleton.html](references/page-skeleton.html).

## 3. Rules baked in (from the rulebook)
- Masthead first, mainnav with agency logo `<img alt>` in an `<a slot="brand" href="/">`, `<main id="main">`, `<sgds-footer>` with the mandatory links.
- `<html lang="en">`; a unique `<title>` ("Step 2 of 4: Booking details – Service – Agency"); exactly one `<h1>`; no skipped heading levels.
- No inline `style=""`, no hex/rgb values — only `sgds:` utilities and `--sgds-*` tokens (confirm names in the skills or the package's `themes/day.css`).
- Every field: visible `label`, `hintText` for formats, `autocomplete` on personal-data fields, mark optional fields "(optional)" with a legend (DSS BD-7). Always set `placeholder` — either a helpful example or `placeholder=""` — because SGDS inputs otherwise show the literal text "placeholder". Never use a placeholder as the label.
- Transactional flows: prerequisites page (TX-2), `<sgds-stepper>` (TX-4), save draft (TX-5), review page before submit (WCAG 3.3.4), clear success/failure page with reference number and next steps (TX-9/10/12/13).
- Errors: inline via the component's validation feedback plus an error summary at top for long forms; messages say how to fix.
- To show or hide a section, toggle the `sgds:hidden` class together with the `hidden` attribute. The `hidden` attribute alone loses to display utilities such as `sgds:flex`, and also to SGDS components' own display styles, so hidden content stays visible.
- Don't use `<sgds-system-banner>` for prototype or page notices: in 3.34.0 its item text can render dark on the dark banner. Use `<sgds-alert show variant="warning" outlined>` at the top of `<main>` instead.
- Inside a danger alert (error summary), use `outlined` so the links keep their contrast.
- Never put `novalidate` on a `<form>` that relies on SGDS validation. It switches off validation for every SGDS field inside it, so `reportValidity()` returns true for empty required fields. Use `type="button"` buttons and call `reportValidity()` per field instead.
- Help: a consistent help/contact link in the same place on every page (WCAG 3.2.6, DSS BD-9).
- Icon-only buttons get `ariaLabel`; status changes use `role="status"` / `aria-live`.
- Targets ≥ 24×24 px (SGDS defaults meet this — don't shrink them).
- Older adults (SG OA checks, on by default for citizen-facing services): no auto-advancing carousels or auto-updating content; icons always with text labels; primary actions large and well spaced from destructive ones; plain words; help and contact easy to find.

## 4. Build the CSS
SGDS utility classes must be compiled. Run:

```bash
bash ${CLAUDE_PLUGIN_ROOT}/skills/code/scripts/build_sgds_css.sh <page.html> <page>.sgds.css <sgds-version>
```

Pin the version (check the latest with `npm view @govtechsg/sgds-web-component version`) and use the same version in the page's CDN script tag. Link the built CSS in `<head>`. The output contains day-theme tokens, foundation CSS and only the utilities the page uses.

## 5. Check before handing over
1. Run `python3 ${CLAUDE_PLUGIN_ROOT}/skills/verify/scripts/html_audit.py <page.html>` and fix every finding.
2. If a browser is available, open the page (desktop 1280px and mobile 375px) and look at it: components render, nothing overflows, focus is visible when tabbing.
3. List the rules you applied and any assumptions.

## 6. Deliver
Send the HTML and CSS files (or publish as a page if the user wants a shareable link). Offer next steps: `verify` for a full rulebook check, `report` for a compliance report, or `odc-handoff` to package it for OutSystems ODC.
