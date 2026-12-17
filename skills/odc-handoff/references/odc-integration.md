# SGDS v3 in OutSystems Developer Cloud (ODC)

Items marked **Confirm in ODC** depend on the tenant, OutSystems UI version or ODC Studio release; state them as steps to verify, not facts.

## 1. One-time app setup

**Theme CSS**
- ODC apps have an app theme whose CSS loads after the OutSystems UI base theme, so `:root` CSS variables in it override OutSystems UI ones.
- Paste `sgds-theme.css` (from `build_sgds_css.sh`) into the app theme's stylesheet, or add it as a CSS resource referenced by the theme. **Confirm in ODC** which option your team standardises on.
- The built CSS uses cascade layers (`@layer base`, `@layer utilities`). Unlayered CSS (including OutSystems UI's) beats layered CSS whatever the order, so OutSystems UI rules may win over SGDS reboot and `sgds:` utilities on native widgets. **Confirm in ODC** on a test screen; if OutSystems UI wins, either keep SGDS styling on web components only (their styles live in shadow DOM and aren't affected), or scope overrides in the theme. Never fix this with inline styles.

**Font** — load Inter (weights 300/400/600/700) in the theme or layout. **Confirm in ODC** whether external font URLs are allowed by your CSP; otherwise host the font files as app resources.

**SGDS web components script** — load `@govtechsg/sgds-web-component@<pinned-version>` once, from the layout block: either import the UMD file (`index.umd.min.js` from the npm package) as an app script resource, or load the pinned jsDelivr URL. Prefer the imported resource for production: no external dependency, and it fits a strict CSP. **Confirm in ODC** how your team adds and requires scripts.

## 2. Page chrome
Put the mandatory chrome in the **Layout** block so every screen gets it:
- HTML Element widget, tag `sgds-masthead`, attribute `fluid` — first element in the layout.
- HTML Element `sgds-mainnav` with an `<a slot="brand" href="/">` containing the agency logo `<img alt>`.
- Main content placeholder inside an element with class `sgds-container` (or `sgds-container-sidebar`) and `id="main"`; use a `main` element if the layout allows, otherwise `role="main"`.
- HTML Element `sgds-footer` with the mandatory link attributes (`contactHref`, `feedbackHref`, `faqHref`, `privacyHref`, `termsOfUseHref`, `sitemapHref`).

Web components are placed with ODC's **HTML Element** widget: set the tag name (e.g. `sgds-button`) and add attributes. Slots are child elements with a `slot` attribute.

## 3. Web component vs native widget — decision rules

| Use the **SGDS web component** (HTML Element) when | Use a **native OutSystems widget + SGDS tokens** when |
|---|---|
| Display and chrome: masthead, mainnav, footer, breadcrumb, alert, badge, card, stepper, accordion, tab, toast, system-banner, modal shell, link, button | The element needs two-way binding to ODC variables with ODC validation: complex forms, inputs inside table records, aggregate-driven lists |
| Simple forms where values can be read on submit with JS | The team needs ODC's built-in validation and data binding with little custom JS |
| Exact SGDS look and built-in accessibility matter most | ODC-specific widgets with no SGDS equivalent |

For native widgets, style them using SGDS tokens in the theme CSS (`var(--sgds-…)`), and re-check the accessibility that SGDS components would have given you for free: labels, error linkage, focus styles.

## 4. Events and data with web components
- SGDS components emit custom events (for example `sgds-change`, `sgds-input`, `sgds-blur` — confirm the names in the component's reference in the bundled sgds-components skill).
- Wire them in the screen's **OnReady** with a JavaScript node: `addEventListener` on the element, then call an ODC client action through `$actions` to update a local variable. Remove listeners in **OnDestroy**.
- To set values or state from ODC, set attributes/properties on the element from JavaScript (for example `invalid` and `invalidFeedback` for server-side errors).
- Forms: follow [sgds-forms](../../sgds-forms/SKILL.md) (constraint validation, `hasFeedback`, `setInvalid`, `FormData`). Validate on the server again in ODC server actions — client validation is never enough.
- **Confirm in ODC**: the exact JavaScript node API and how your team wraps these patterns. A reusable block per form component (an "SGDS Input" block with input parameters and an OnChange event) keeps screens clean, so build them once.

## 5. QA notes for ODC builds
- Check that OutSystems UI doesn't add a second focus outline or hide the SGDS one.
- Check that ODC feedback messages (toasts) use `role="status"` / `aria-live`, or replace them with `sgds-toast`.
- Check page titles per screen (ODC screen Title property) against the pattern "Step – Service – Agency".
- Run the automated scan (e.g. Oobee) on the deployed dev environment, not on the prototype only.
