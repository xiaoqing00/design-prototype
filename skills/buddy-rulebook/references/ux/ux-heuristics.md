# UX heuristics and content design

Use for the UX section of a verify/report. These are judgement calls: give the reason and the user impact, not just the rule.

## H — Usability heuristics (Nielsen's 10, applied to government services)

| ID | Heuristic | What to look for in a gov.sg service |
|---|---|---|
| H1 | Visibility of system status | Progress through steps, loading states, "saved" confirmations, clear transaction status |
| H2 | Match with the real world | Citizen language, not agency jargon; dates DD/MM/YYYY; SGD currency; local address formats (postal code look-up) |
| H3 | User control and freedom | Back without losing data, cancel, edit before submit, undo where possible |
| H4 | Consistency and standards | Same patterns as other gov.sg services (SGDS), same terms throughout |
| H5 | Error prevention | Constraints, sensible defaults, confirmation before irreversible or financial actions |
| H6 | Recognition over recall | Show previous answers on review page; don't ask users to remember reference numbers across screens |
| H7 | Flexibility and efficiency | Pre-fill via MyInfo; shortcuts for frequent users; save and resume |
| H8 | Aesthetic and minimalist design | One primary action per screen; no unnecessary fields; clear visual hierarchy |
| H9 | Help users recover from errors | Plain-language errors near the field + error summary at top for long forms |
| H10 | Help and documentation | Contextual help, FAQ link, contact channel in a consistent place |

## C — Content design

| ID | Rule |
|---|---|
| C1 | Plain English; aim for reading age around 12; short sentences; active voice |
| C2 | Front-load headings and links with the key words |
| C3 | Buttons say what they do ("Submit application", not "OK") |
| C4 | Errors: say what happened and how to fix it, without blame ("Enter your NRIC number in the format S1234567A") |
| C5 | Expand abbreviations on first use (DSS WU-4) |
| C6 | Use "you" for the user; avoid "please" overuse and legalese |

## F — Form patterns

| ID | Rule |
|---|---|
| F1 | One question or a small related group per step for long transactions (DSS TX-3) |
| F2 | Labels above fields, always visible (no placeholder-only labels) |
| F3 | Mark optional fields "(optional)" or mandatory with a legend (DSS BD-7) |
| F4 | Review page before submit for legal/financial/data transactions (WCAG 3.3.4) |
| F5 | Error summary at the top linking to each field, plus inline errors |
| F6 | Don't ask for information the government already has (DSS TX-6) |

## Rating
Map UX findings to severity using severity.md: a heuristic issue that would cause task failure is Major or Critical; friction is Minor.
