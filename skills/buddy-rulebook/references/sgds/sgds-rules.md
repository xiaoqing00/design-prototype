# SGDS v3 compliance rules

What to check. For how to implement, read the bundled GovTech skills (start at [sgds-workflow](../../../sgds-workflow/SKILL.md); components in [sgds-components](../../../sgds-components/SKILL.md); tokens in [sgds-theming](../../../sgds-theming/SKILL.md) and [sgds-utilities](../../../sgds-utilities/SKILL.md)). Package: `@govtechsg/sgds-web-component` (v3). Figma: SGDS UI Kit (file key ODMmF73pUDBrtH3sNjMM5U).

## S1 — Mandatory page chrome (Critical if missing on .gov.sg pages)
- S1.1 `<sgds-masthead>` (Official Government Banner) is the first element on the page (DSS TL-3).
- S1.2 `<sgds-mainnav>` with agency/initiative logo or name in the `brand` slot, top-left, linked to home (DSS TL-2).
- S1.3 `<sgds-footer>` on every page (DSS TL-4).
- S1.4 Page content wrapped in `.sgds-container` (public-facing) or `.sgds-container-sidebar` (internal/dashboard/transactional sidebar app).

## S2 — Component-first (Major)
- S2.1 Use an `<sgds-*>` component whenever one exists (button, input, select, combo-box, checkbox, radio, datepicker, file-upload, stepper, modal, drawer, alert, toast, system-banner, table/data-table, pagination, tab, accordion, breadcrumb, sidenav, etc.). Custom markup that recreates an SGDS component is a finding.
- S2.2 Use component props and slots as documented in `sgds-components/references/<component>.md` — no invented attributes.
- S2.3 In Figma, use SGDS UI Kit component instances (not detached copies).

## S3 — Tokens, not hardcoded values (Major)
- S3.1 Colours come from SGDS semantic tokens (`--sgds-*-color-*`, `--sgds-*-surface-*`, `--sgds-*-border-color-*`) or `sgds:` utility classes — never raw hex/rgb in custom CSS.
- S3.2 Prefer **semantic** tokens (e.g. `--sgds-warning-surface-default`) over palette tokens (e.g. `--sgds-red-500`) in product code.
- S3.3 Spacing uses SGDS spacer tokens / `sgds:` spacing utilities (4px base unit) — no arbitrary px margins.
- S3.4 Typography uses the SGDS type scale and `--sgds-font-family-*` tokens (Inter by default, weights 300/400/600/700).
- S3.5 Brand colour changes only via `--sgds-product-primary-100…900` overrides (see sgds-theming).
- S3.6 Border radius via `--sgds-{purpose}-border-radius` tokens.
- S3.7 In Figma, fills/strokes/text use SGDS variables and styles, not local hex values.

## S4 — Styling method (Minor/Major)
- S4.1 No inline `style=""` attributes; style with `class` + `sgds:` utilities (GovTech rule).
- S4.2 CSS import order: `themes/day.css` → `css/sgds.css` → `css/utility.css` (utility CSS compiled by Tailwind v4; for ODC use the precompiled file from odc-handoff).
- S4.3 Night mode, if offered, via `themes/night.css` + `.sgds-night-theme` on `<html>`.

## S5 — Content (Minor)
- S5.1 Follow [sgds-writing](../../../sgds-writing/SKILL.md) for labels, errors, tooltips and helper text.

## Before checking token names
Never guess a token or component name. Look it up in the bundled skill references, or in `themes/day.css` of the package when code is available. If a name can't be confirmed, mark the finding **Needs review**.
