# ODC handoff: Register a bus and driver

**Prototype:** v4 ([HTML](../bus-registration-v4.html) · [single file](../bus-registration-v4-standalone.html) · [quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/bus-registration/bus-registration-v4.html))
**Theme:** [`sgds-theme.css`](sgds-theme.css) · **SGDS:** `@govtechsg/sgds-web-component@3.34.0` · **Rulebook:** v1.3 · **DSS profile:** High Impact (assumed)
**Verdict:** **Ready with fixes**: 0 Critical, 1 Major (in the SGDS library, see §7), 0 Minor, 1 Advisory

> This is a pre-implementation design check, not a certified audit. All data in the prototype is dummy data.

Items marked **Confirm in ODC** depend on your tenant, OutSystems UI version or ODC Studio release. Check them on a test screen first.

---

## 1. Overview

**User story:** As a bus operator signed in for my company, I want to register a bus and its main driver online, so the bus can operate on public roads without a visit to a counter.

| View | Purpose | Page title (ODC screen Title) |
|---|---|---|
| Before you start | What to prepare, time, fee | Before you start – Register a bus and driver – Agency name |
| Step 1 Bus details | Vehicle and company | Step 1 of 4: Bus details – … |
| Step 2 Driver details | Main driver, optional relief driver | Step 2 of 4: Driver details – … |
| Step 3 Documents | Log card, BDVL, insurance (optional) | Step 3 of 4: Documents – … |
| Step 4 Check your answers | Review, Change links, declaration | Step 4 of 4: Check your answers – … |
| Application submitted | Reference number, next steps | Application submitted – … |
| Application not submitted | Failure, retry, help | Error: Application not submitted – … |
| Session timeout dialog | Warn at 13 min idle, log out at 15 min | (dialog, no title change) |

Prefix the title with `Error: ` while the error summary is shown.

**Suggested ODC structure:** one screen per row above, or one screen with a step variable, if your team prefers. Both work. Keep each step's URL free of record IDs (SEC-27).

---

## 2. Setup (once per app)

1. **Theme CSS.** Paste [`sgds-theme.css`](sgds-theme.css) into the app theme, or add it as a CSS resource the theme references (**Confirm in ODC** which your team uses). It contains:
   - SGDS 3.34.0 day-theme tokens, foundation CSS, and only the `sgds:` utilities these screens use
   - the focus-ring override at the end (`--sgds-outline-focus` → `--sgds-blue-600`, 5.34:1 on white), with the footer kept on `--sgds-blue-400`
2. **Cascade layers.** The SGDS CSS uses `@layer`. OutSystems UI's unlayered CSS can beat it on *native* widgets. **Confirm in ODC** on a test screen. If OutSystems UI wins, keep SGDS styling on web components only, or scope overrides in the theme. Never use inline styles.
3. **Font.** Load Inter 300/400/600/700. **Confirm in ODC** whether your CSP allows `fonts.googleapis.com`; otherwise host the font files as app resources.
4. **SGDS script.** Import `index.umd.min.js` from `@govtechsg/sgds-web-component@3.34.0` as an app script resource and require it in the Layout. Prefer this over the CDN for production (strict CSP, no external dependency). If you load it from a CDN, pin the version and add Subresource Integrity (SEC-13).
5. **WOGAA.** Add the agency's WOGAA script (PR-2, Level 0). The prototype only has a placeholder comment. Don't invent an ID.

---

## 3. Layout block (every screen)

| Region | SGDS component or class | ODC widget | Attributes / props | Notes |
|---|---|---|---|---|
| Government banner | `sgds-masthead` | HTML Element | `fluid` | First element on the page (TL-3) |
| Skip link | `<a href="#main">` + `sgds:sr-only sgds:focus:not-sr-only sgds:focus:block sgds:focus:p-component-md sgds:focus:bg-surface-default sgds:focus:text-link-default sgds:focus:underline` | Link | Text "Skip to main content" | Straight after the masthead. Hidden until focused (WCAG 2.4.1) |
| Main nav | `sgds-mainnav` | HTML Element | `fluid` | |
| Agency logo | `<a slot="brand" href="/"><img alt="Agency name homepage">` | Link + Image | | Replace the placeholder logo (TL-2) |
| Nav items | `sgds-mainnav-item` | HTML Element | `active` on the current item | "Bus services", "Help" |
| Log out (always visible) | `sgds-button` | HTML Element | `slot="non-collapsible" variant="ghost" href="/logout" ariaLabel="Log out"` | Visible on mobile too (SEC-6) |
| Account menu | `sgds-mainnav-profile` | HTML Element | `slot="profile" label="{User.Name}" secondaryText="{Company.Name}" ariaLabel="Account menu for {User.Name}" close="outside"` | Signed-in indication (BD-8). Contains My applications, Log out |
| Prototype notice | `sgds-alert` | — | | **Remove in the build.** Prototype only |
| Content | `main#main.sgds-container.sgds:py-layout-md`, `tabindex="-1"` | Container / main placeholder | | Use `main` if the layout allows, otherwise `role="main"` |
| Column | `.sgds-grid` > `.sgds-col-4.sgds-col-sm-8.sgds-col-lg-8` | Container | | 8 of 12 columns on desktop, full width on mobile |
| Page heading | `h1#page-h1` `sgds:text-heading-xl sgds:font-bold sgds:text-heading-default sgds:mb-layout-xs`, `tabindex="-1"` | Text (Heading 1) | | Exactly one `h1`. Focus moves here on each step change |
| Help panel | `aside` `sgds:mt-layout-md sgds:p-component-lg sgds:bg-surface-raised sgds:rounded-lg` | Container | Heading "Need help?" | **Same place on every screen** (WCAG 3.2.6, BD-9). Custom block built from tokens |
| Footer | `sgds-footer` | HTML Element | `contactHref feedbackHref faqHref privacyHref termsOfUseHref sitemapHref` | Real URLs from the agency (TL-4) |
| Timeout dialog | `sgds-modal` | HTML Element | `noCloseButton` | See §4.8 |

---

## 4. Screen build map

**Element type:** **WC** = SGDS web component in an HTML Element widget · **Native** = OutSystems widget styled with SGDS tokens.
These screens use **WC for every form field**. The forms are short, and SGDS gives labels, error linkage and focus styles for free. Values are read on Continue and validated again in server actions. Wrap each field type once as a reusable block, such as "SGDS Input" with input parameters and an OnChange event.

### 4.1 Before you start

| Element | SGDS | Type | Props | Behaviour | Data |
|---|---|---|---|---|---|
| Intro | `p.sgds:text-body-lg.sgds:text-body-default` | Native | | | Static |
| "Before you start" heading | `h2.sgds:text-heading-md.sgds:font-semibold` | Native | | | |
| What you need | `ul.sgds:list-disc.sgds:pl-layout-sm` | Native | | | Static (TX-2) |
| Fee | `sgds-alert` | WC | `show variant="info" outlined title="Fee"` | | `{Fee.Amount}`: **agency to confirm** (TX-7) |
| Start registration | `sgds-button` | WC | `size="lg" ariaLabel="Start registration"` | Go to Step 1. Create a draft | Draft created on first save, not on click |

### 4.2 Steps 1 to 4: shared parts

| Element | SGDS | Type | Props | Behaviour |
|---|---|---|---|---|
| Progress | `sgds-stepper` > 4 × `sgds-step` | WC | `activeStep="{Step}"`. Headers: Bus details, Driver details, Documents, Check your answers | Not clickable. Set `activeStep` from ODC |
| Step status | `p#step-status` | Native | `role="status" aria-live="polite"` | Text "Step n of 4: {name}" (WCAG 4.1.3) |
| Error summary | `sgds-alert` in a `div` with `tabindex="-1"` | WC | `show variant="danger" outlined title="Check these fields"` | On Continue with errors: list each error as a link to its field, focus the summary, prefix the title with "Error: " (WCAG 3.3.1) |
| Draft saved | `sgds-alert` in a `div` with `role="status"` | WC | `show variant="success" outlined title="Draft saved"` | Text: "Your draft is saved until {Draft.ExpiryDate:d MMMM yyyy}. Find it under My applications." (TX-5) |
| Step wrapper | `fieldset.sgds:border-0.sgds:p-0.sgds:m-0.sgds:min-w-0` + `legend.sgds:text-heading-lg` | Native | | One fieldset per step |
| Required legend | `p.sgds:text-body-md.sgds:text-body-subtle` | Native | "All fields are required unless marked (optional)." | BD-7 |
| Back | `sgds-button` | WC | `variant="outline" size="lg"` | "Back to start" on step 1, otherwise "Back". Keep the entered values |
| Save draft | `sgds-button` | WC | `variant="ghost" size="lg"` | Server action SaveDraft. Show "Draft saved" |
| Continue / Submit | `sgds-button` | WC | `size="lg"` | Validate the visible step. On step 4 the label is "Submit application" |

Show and hide steps by toggling **both** the `hidden` attribute and the `sgds:hidden` class. `hidden` alone loses to display utilities and SGDS component styles.

### 4.3 Step 1: Bus details

| Field | SGDS | Props | Validation (client, then server) | Data |
|---|---|---|---|---|
| Vehicle registration number | `sgds-input` | `label hintText="As shown on the vehicle log card, for example PC1234X" placeholder="" autocomplete="off" required hasFeedback="both"` | `pattern="[A-Za-z]{1,3}[0-9]{1,4}[A-Za-z]"`. "Enter the vehicle registration number in the format PC1234X" | `Application.VehicleRegNo` (uppercase on save) |
| Chassis number | `sgds-input` | `minlength="17" maxlength="17" autocomplete="off"` | "Enter the 17-character chassis number" | `Application.ChassisNo` |
| Type of bus | `sgds-radio-group` > 3 × `sgds-radio` | `required hasFeedback` | "Select the type of bus" | `Application.BusType` (single / double / mini) |
| Make | `sgds-select` > `sgds-select-option` | `placeholder="Select a make" required hasFeedback` | "Select the make of the bus" | `Application.Make`. Options from a static entity |
| Year of manufacture | `sgds-input type="number"` | `min="2000" max="{CurrentYear+1}"` | "Enter a year from 2000 to 2027" | `Application.YearMade` |
| Passenger seats | `sgds-input type="number"` | `min="1" max="120"`. Hint "Do not include the driver's seat" | "Enter a number of seats from 1 to 120" | `Application.Seats` |
| Company Unique Entity Number (UEN) | `sgds-input` | `readonly value="{Company.UEN}"`. Hint names the company and says to ask the Corppass administrator to change it | None: pre-filled | **From the sign-in session, never from the client** (TX-6, WCAG 3.3.7) |

### 4.4 Step 2: Driver details

| Field | SGDS | Props | Validation | Data |
|---|---|---|---|---|
| Full name | `sgds-input` | `autocomplete="off"` | "Enter the driver's full name" | `Driver.Name` |
| NRIC or FIN | `sgds-input` | `pattern="[STFGMstfgm][0-9]{7}[A-Za-z]" autocomplete="off"` | "Enter a valid NRIC or FIN, for example S1234567A". **Server: checksum** | `Driver.IdNo`. **Sensitive**: mask everywhere it's shown (SEC-2) |
| Date of birth | `sgds-datepicker` | `maxDate="{Today−21y}"`. Hint "For example, 12/03/1980. The driver must be at least 21 years old." | **Confirm the rule with the agency.** Is it needed if the BDVL proves eligibility? (SEC-1) | `Driver.Dob` |
| Mobile number | `sgds-input type="tel"` | `pattern="[89][0-9]{3} ?[0-9]{4}" autocomplete="off"` | "Enter an 8-digit mobile number starting with 8 or 9" | `Driver.Mobile` |
| Email address (optional) | `sgds-input type="email"` | `autocomplete="off"` | "Enter an email address in the format name@example.com" | `Driver.Email` |
| BDVL number | `sgds-input` | `autocomplete="off"` | "Enter the BDVL number" | `Driver.BdvlNo` |
| BDVL expiry date | `sgds-datepicker` | `minDate="{Today+3m}"` | "Enter an expiry date at least 3 months from today": **confirm the rule** | `Driver.BdvlExpiry` |
| Add a relief driver? | `sgds-radio-group` | `value="no" required` | | On `sgds-change` show or hide the relief fields and toggle `required` on them |
| Relief driver name, NRIC/FIN, BDVL | 3 × `sgds-input` in `div.sgds:border-l-4.sgds:border-default.sgds:pl-layout-xs` | `autocomplete="off"`. Required only when shown | Same messages as the main driver | `ReliefDriver.*` |

Driver fields use `autocomplete="off"` on purpose. The driver is usually someone else, so the browser must not fill in the signed-in user's own details.

### 4.5 Step 3: Documents

| Field | SGDS | Props | Behaviour | Data |
|---|---|---|---|---|
| Vehicle log card | `sgds-file-upload` | `accept=".pdf,.jpg,.jpeg,.png" required hasFeedback`. Slot text "Choose file" | On `sgds-add-files` upload and set `setFileUploadState(i,"loading"\|"success"\|"error")` | `Document` (type LOGCARD) |
| Main driver's BDVL | `sgds-file-upload` | `multiple required` | Front and back | `Document` (type BDVL) |
| Motor insurance certificate (optional) | `sgds-file-upload` | | | `Document` (type INSURANCE) |

Types and the 5 MB limit are shown in the step intro (SEC-7). **The server must check the type, size and file signature, and scan for malware.** Never trust `accept`.

### 4.6 Step 4: Check your answers

| Element | SGDS | Props | Behaviour |
|---|---|---|---|
| Section headings | `h2.sgds:text-heading-sm` | | Bus details / Driver details / Documents |
| Change buttons | `sgds-button` | `variant="ghost" ariaLabel="Change bus details"` (etc.) | Go back to that step and keep all values |
| Answers | `sgds-description-list-group bordered` > `sgds-description-list` with `<span slot="data">` | | Build from server data. **Set values with text, never HTML** |
| Formats | | | NRIC/FIN `S****567A`. Dates "12 March 1980". Mobile "9123 4567". Missing values "Not given" or "Not uploaded" |
| Declaration | `sgds-checkbox` | `required hasFeedback hasDefaultSlot` | Slot text is the declaration. Required to submit |

### 4.7 Result screens

| Screen | Elements | Notes |
|---|---|---|
| **Application submitted** | `sgds-alert variant="success" outlined` with the reference number. "What happens next" `ol`. Buttons "Go to My applications" (`href`) and "Print this page". Shared computer reminder | Confirmation goes to the **applicant's registered email, masked** (`t***@…`), and a text message to the main driver. Includes "If you did not make this application, call 6123 4567 straight away" (SEC-23). Payment: "log in and pay … under My applications. We will never send you a link to pay" (SEC-5). Timeframe "within five working days" (TX-12): **confirm** |
| **Application not submitted** | `sgds-alert variant="danger" outlined`, "What you can do" list, "Try submitting again", "Go to My applications" | Show **only** when the server confirms nothing was submitted. On an unclear result (timeout), check the status before showing either screen (SEC-22). Keep the draft. Error code shown, no system details (SEC-4) |

### 4.8 Session timeout dialog

| Element | Props | Behaviour |
|---|---|---|
| `sgds-modal#timeout-modal` | `noCloseButton` | Open after **13 minutes idle**. Activity = keydown, pointerdown, input |
| Title / description | `slot="title"`, `slot="description"` | "Do you need more time?" / "For your security, we will log you out in 2 minutes …" |
| Countdown | `p` with `aria-hidden="true"` | "Time left: m:ss", updated every second. Not announced every second |
| Log out now | `sgds-button variant="outline" href="/logout"` | |
| Stay logged in | `sgds-button` | **Focus moves here on `sgds-after-show`.** Extends the **server** session. Esc or the overlay counts as "stay" |
| Logged out state | Title "You have been logged out". "Log in again" button, focused | At 15 minutes: end the server session, keep the draft. `sgds-close` is prevented in this state |

**Confirm in ODC** how the session timeout is configured, and keep the client warning in step with the real server timeout (WCAG 2.2.1, SEC-6, SEC-17).

---

## 5. Tokens and classes used

Use only these. **No hex values, no inline styles.** If you need another value, pick an SGDS token and rebuild the theme.

- **Layout:** `sgds-container`, `sgds-grid`, `sgds-col-4`, `sgds-col-sm-8`, `sgds-col-lg-8`, `sgds:flex`, `sgds:flex-col`, `sgds:flex-wrap`, `sgds:justify-between`, `sgds:items-center`, `sgds:hidden`, `sgds:min-w-0`
- **Spacing:** `sgds:gap-component-md`, `sgds:gap-layout-xs`, `sgds:gap-layout-sm`, `sgds:mb-component-xs`, `sgds:mb-component-sm`, `sgds:mb-layout-xs`, `sgds:mb-layout-sm`, `sgds:mt-layout-xs`, `sgds:mt-layout-sm`, `sgds:mt-layout-md`, `sgds:py-layout-md`, `sgds:pt-layout-xs`, `sgds:pl-layout-xs`, `sgds:pl-layout-sm`, `sgds:p-component-lg`, `sgds:p-0`, `sgds:m-0`
- **Type:** `sgds:text-heading-xl`, `sgds:text-heading-lg`, `sgds:text-heading-md`, `sgds:text-heading-sm`, `sgds:text-body-lg`, `sgds:text-body-md`, `sgds:font-bold`, `sgds:font-semibold`, `sgds:underline`, `sgds:list-disc`, `sgds:list-decimal`
- **Colour:** `sgds:text-heading-default`, `sgds:text-body-default`, `sgds:text-body-subtle`, `sgds:text-link-default`, `sgds:bg-surface-raised`, `sgds:bg-surface-default`, `sgds:border-default`
- **Borders and radius:** `sgds:border-0`, `sgds:border-t`, `sgds:border-l-4`, `sgds:rounded-lg`
- **Skip link:** `sgds:sr-only`, `sgds:focus:not-sr-only`, `sgds:focus:block`, `sgds:focus:p-component-md`, `sgds:focus:bg-surface-default`, `sgds:focus:text-link-default`, `sgds:focus:underline`
- **Token override:** `--sgds-outline-focus` (see §2)

---

## 6. Events and ODC wiring

Wire these in the screen's **OnReady** with a JavaScript node, call ODC client actions through `$actions`, and remove the listeners in **OnDestroy**. **Confirm in ODC** the exact JavaScript node API.

| Element | Event | Do |
|---|---|---|
| Relief driver radio group | `sgds-change` | Update `HasRelief`. Show or hide the fields. Toggle `required` |
| Each input | `sgds-input` / `sgds-change` | Update the local variable |
| Datepickers | `sgds-change-date` | Update the local variable (value is `DD/MM/YYYY`) |
| File uploads | `sgds-add-files`, `sgds-remove-file` | Upload. Set `setFileUploadState` |
| Timeout modal | `sgds-after-show`, `sgds-close` | Focus the primary button. Treat close as "stay", except once logged out |
| Continue | click | Call `reportValidity()` on each visible field. Build the error summary. If valid, call the server action. Show server errors with `setInvalid()` and `invalidFeedback` |

Don't put `novalidate` on a form that relies on SGDS validation: it switches off validation for every SGDS field inside it.

---

## 7. Security requirements

### 7.1 Data and access

| Screen | Sign-in | Who can view / act | Personal data | Masking |
|---|---|---|---|---|
| All screens | Required: **business sign-in (Corppass)**. **Confirm** with the agency (SEC-3) | Company users with the bus-registration role: **agency to define roles** | — | — |
| Step 1 | Required | Submitter role | Company UEN (from session) | — |
| Step 2 | Required | Submitter role | Driver name, NRIC/FIN, date of birth, mobile, email, BDVL no. and expiry. Relief driver name, NRIC/FIN, BDVL | NRIC/FIN masked on every display screen |
| Step 3 | Required | Submitter role | Documents with personal data | Not shown back, only file names |
| Step 4 | Required | Submitter role | All of the above | NRIC/FIN masked |
| Submitted / failed | Required | Submitter role | Reference number, masked email | Email masked |
| My applications | Required | Company users: **define** whether all company users or only the submitter | Applications of **this company only** | — |

Never put NRIC/FIN or other personal data in URLs, page titles, logs, or SMS and email text (SEC-2, SEC-14).

### 7.2 APIs (server actions or REST)

| API | Auth | Returns (no more than the screen needs) | Rate limit |
|---|---|---|---|
| GetCompanyContext | Session | Company name, UEN, user name | — |
| SaveDraft | Session + company check | Draft ID (not guessable), expiry date | Yes: **set** |
| UploadDocument | Session + draft owner | File ID, state | Yes: size, count, rate |
| SubmitApplication | Session + draft owner, re-validate everything | Reference number, status | Yes |
| GetApplicationStatus | Session + company check | Status, next step | Yes |

### 7.3 Security acceptance criteria

- **SEC-8, SEC-16:** Given I am signed in as user B of another company, when I open user A's draft or application by changing its ID, then access is refused with a generic message and no data is shown.
- **SEC-9:** Every input is validated in a server action (formats, NRIC/FIN checksum, dates, file type and size), whatever the client checks.
- **SEC-12:** No personal data, tokens or secrets are kept in client variables, local storage or session storage.
- **SEC-6, SEC-17:** After 13 idle minutes a warning appears with "Stay logged in". At 15 minutes the server session ends. After log out, the back button shows no data.
- **SEC-22:** Given the submission fails or times out, then the screen never shows success, says nothing was submitted, keeps the draft and offers a retry. On an unclear result, the status is checked first.
- **SEC-23:** Given I submit, then a confirmation goes to the applicant's registered contact with "If you did not make this application, call …".
- **SEC-5:** No email or SMS contains a payment or sign-in link. Messages name My applications as the place to pay.
- **SEC-27, SEC-8:** Draft and application IDs in URLs are not guessable. The reference number is never the only key to a record. Actions the role can't perform are hidden and refused by the server.
- **SEC-7:** Uploads are checked on the server for type, size and signature, and scanned for malware before storage.
- **SEC-13:** The SGDS script is imported as an app resource, or loaded from a pinned CDN URL with Subresource Integrity.

### 7.4 To be set by the security team

Data classification and IM8 risk tier (SEC-10), VAPT (SEC-19) and security sign-off (SEC-20). See the Application Security and Secure Development groups of the IM8 Reform catalog.

---

## 8. Acceptance criteria (design, accessibility, DSS)

1. The Official Government Banner is the topmost element on every screen (TL-3). The agency logo top-left links home (TL-2). The SGDS footer has all mandatory links (TL-4).
2. Given I press Tab on any screen, then the second stop is "Skip to main content", and Enter moves focus to the main content (WCAG 2.4.1).
3. Every focusable element shows a visible focus ring of at least 3:1 against its background (WCAG 2.4.7, 1.4.11). *Known exception: the masthead "How to identify" button, see §9.*
4. Given I press Continue with an empty required field, then focus moves to the error summary, each error links to its field, and each field shows an inline message that says how to fix it (WCAG 3.3.1, 3.3.3; F5).
5. Given I change step, then the page title, the stepper and the "Step n of 4" status update, and focus moves to the page heading (WCAG 2.4.2, 4.1.3; TX-4).
6. Given I press Save draft, then a "Draft saved" message with the expiry date is announced (TX-5, WCAG 4.1.3).
7. Given I am on Check your answers, then every answer is shown, NRIC/FIN is masked, and each Change button returns to its step with my answers kept (WCAG 3.3.4; SEC-2).
8. Given I don't tick the declaration, then I can't submit, and I'm told why.
9. Optional fields say "(optional)", and every step has the required-fields legend (BD-7).
10. The help panel appears in the same place on every screen (WCAG 3.2.6, BD-9).
11. At 320 px width and at 200% zoom nothing scrolls sideways (WCAG 1.4.10, 1.4.4).
12. All targets are at least 24 × 24 px. Primary buttons use `size="lg"` (WCAG 2.5.8, SS 618 OA-5).
13. Log out is visible at every screen size (SEC-6).

---

## 9. Compliance baseline (v4)

| Rule set | Score | Pass | Fail | Needs review | Not testable | N/A |
|---|---|---|---|---|---|---|
| WCAG 2.2 AA | 98% | 40 | 1 | 2 | 1 | 13 |
| IM8: DSS (BD, TL, TX) | 100% | 21 | 0 | 2 | 1 | 6 |
| SS 618 older adults (advisory) | 90% | 9 | 1 | 0 | 0 | 0 |
| SGDS v3 | 100% | 14 | 0 | 0 | 0 | 4 |
| UX heuristics | 100% | 23 | 0 | 0 | 0 | 0 |
| Security by design | 100% | 9 | 0 | 3 | 0 | 3 |

**Open findings**

| # | Severity | Rule | Issue | Owner |
|---|---|---|---|---|
| 1 | Major | WCAG 1.4.11 | The `sgds-masthead` "How to identify" focus ring is #60AAF4 on #F7F7F7 = 2.29:1. The colour is hard-coded in the component, so the theme can't change it | **Raise with the SGDS team.** Don't patch the component |
| 2 | Advisory | SS 618 OA-6 | On mobile, the nav is only behind the menu button. Help stays visible in the page | Product owner |

**Needs review**
- SEC-1: is the date of birth needed?
- SEC-3: sign-in method and company roles.
- SEC-27: reference number format.
- TX-7: fee amount and refund terms.
- BD-3: other languages.
- WCAG 2.1.1 and 2.1.2: keyboard use of the datepicker and file chooser.

**Process items:** WOGAA (PR-2), availability and downtime notices (PR-3, PR-4), broken links (PR-5), browsers (PR-6), load time (PR-7), user needs (UU-1), usability testing (UU-2).

**QA must test on the built app** (not testable on the prototype):
- keyboard-only through every step, including the datepicker and file upload
- focus visible and never hidden by OutSystems UI or sticky elements
- screen reader announcements (step status, draft saved, errors, timeout dialog)
- reflow at 320 px and 200% zoom
- the real session timeout
- the ODC feedback messages use `role="status"`, or are replaced by `sgds-toast`

---

## 10. Definition of done

- [ ] Open Critical and Major findings fixed, or formally accepted (the masthead focus ring is raised with the SGDS team)
- [ ] Automated scan of the deployed dev app (for example Oobee) clean or triaged
- [ ] Manual keyboard and screen reader pass: NVDA + Chrome, and VoiceOver + Safari or iOS
- [ ] Usability test with bus operators and drivers (UU-2)
- [ ] WOGAA tracking added (PR-2)
- [ ] Security acceptance criteria in §7.3 pass, including the two-account test
- [ ] `/design-buddy:build-review` run before UAT, with verdict **Ready for UAT**

**Placeholders to replace:** agency name and logo, fee, phone number 6123 4567, processing time, error code format, reference number format, draft expiry, footer URLs, and the help guide URL.
