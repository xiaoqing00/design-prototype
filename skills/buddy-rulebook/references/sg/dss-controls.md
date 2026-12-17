# DSS non-WCAG controls

Source: Digital Service Standards control catalog, https://info.standards.tech.gov.sg/control-catalog/dss/ (retrieved December 2026). The DSS is a mandatory part of IM8 (Instruction Manual for ICT&SS Management). The catalog leaves some parameters (days, seconds, browser counts) as agency-set values; ask the user for their agency's values when a check depends on them.

WCAG families (WP, WO, WU, WR) are mapped in [wcag22-aa.md](../intl/wcag22-aa.md); profile levels per service are in [dss-profiles.md](dss-profiles.md).

"Design-checkable" says whether a design/prototype can show it, or it needs process/ops evidence.

## Baseline Design Practices (BD)

| ID | Control | Check | Design-checkable |
|---|---|---|---|
| BD-1 | Responsive Web Design | Works across mobile/tablet/desktop; if mobile is unsuitable, mobile access is disabled with an explanation | Yes |
| BD-2 | Site Search | Multi-page websites have site search (not required for mobile apps, transactional services, or where search is the service) | Yes |
| BD-3 | Support multiple languages | Content available in multiple languages with an easy switcher, where applicable | Yes |
| BD-4 | Clear and Concise Content | Plain, simple language most people understand | Yes |
| BD-5 | Search Engine Optimisation | SEO basics (titles, meta description, headings) — not required for restricted-audience or beta services | Partly |
| BD-6 | Consistent UI Design | One design system or style guide across the whole service → SGDS (see ../sgds/sgds-rules.md) | Yes |
| BD-7 | Mandatory and Optional Fields | Every input shows whether it is mandatory or optional (not required for username/password login) | Yes |
| BD-8 | Log-in Indication | After login, account name or identifier is prominently displayed | Yes |
| BD-9 | Contact Channels | At least one help or assistance channel is provided | Yes |

## Trust and Legitimacy (TL)

| ID | Control | Check | Design-checkable |
|---|---|---|---|
| TL-1 | Official Government Domain | Web service uses a .gov.sg domain (.edu.sg for education institutions) | Live URL only |
| TL-2 | Agency or Initiative Logo | Agency/initiative logo at top left of every page, linked to homepage | Yes |
| TL-3 | Official Government Banner | Official Government Banner (`<sgds-masthead>`) is the topmost element on every page of .gov.sg web services | Yes |
| TL-4 | Official Government Footer | Standard SGDS footer (`<sgds-footer>`) on every page with the specified links in order and copyright line | Yes |
| TL-5 | Mobile App Ownership and Distribution | Apps only via Apple App Store, Google Play, Huawei AppGallery; government retains IP | No (process) |
| TL-6 | Application Store Listings | Full agency name as developer account name | No (process) |

## Transactions and Payments (TX) — apply to transactional pages and flows

| ID | Control | Check | Design-checkable |
|---|---|---|---|
| TX-1 | Digital-First Approach | Transaction completes fully online unless law requires otherwise | Yes (flow) |
| TX-2 | Transaction Prerequisites | All info needed (documents, eligibility, time, fees) shown before starting | Yes |
| TX-3 | Break Down Long Transactions | Long forms split into logical steps/sections | Yes |
| TX-4 | Progress Indicators | Multi-step flows show progress (`<sgds-stepper>`) | Yes |
| TX-5 | Save Draft Function | Long transactions can be saved and resumed | Yes |
| TX-6 | Pre-fill Data | Known data pre-filled; MyInfo/EDH used where Singpass/Corppass is used | Yes |
| TX-7 | Payment and Refund | Payment and refund info shown before payment | Yes |
| TX-8 | Managing Stored Payment Details | Users can update and remove stored payment details | Yes |
| TX-9 | Success or Failure Message | Clear success or failure message at the end | Yes |
| TX-10 | Failed Transaction Details | Failure shows reasons, alternative actions, and appeal/enquiry channels | Yes |
| TX-11 | Payment Details | After payment: receipt number, date, items, payment method, amount | Yes |
| TX-12 | Transaction Outcome | Estimated timeframe when outcome isn't immediate | Yes |
| TX-13 | Post-transaction Acknowledgement | Acknowledgement sent or downloadable after success | Yes |
| TX-14 | Transaction Status Updates | Users notified when status changes | Partly (design the notification) |
| TX-15 | Tracking Transaction Status | Users can track status online, with clear labels and next steps | Yes |

## Performance and Reliability (PR) — mostly live/ops checks

| ID | Control | Check | Design-checkable |
|---|---|---|---|
| PR-1 | Digital Service Review | Periodic review; retire unneeded services | No (process) |
| PR-2 | Digital Service Registration | Registered with WOGAA; tracking code and sentiment feature implemented | Partly (note in handoff) |
| PR-3 | Digital Service Availability | 24/7, or operating hours clearly communicated | Yes (message design) |
| PR-4 | Notify of Scheduled Downtime | Advance notice of downtime (`<sgds-system-banner>`) | Yes (message design) |
| PR-5 | Manage Broken Links | Broken links detected and fixed within agency-set days | Live URL only |
| PR-6 | Browser Compatibility | Latest major versions of widely used browsers | Live/QA |
| PR-7 | Optimise Load Times | Page load within agency-set seconds | Live URL only |

## Understand Users (UU)

| ID | Control | Check | Design-checkable |
|---|---|---|---|
| UU-1 | Understand user needs | User needs and context documented before new service/redesign/major feature | Evidence needed — ask the user |
| UU-2 | Test with users | Usability testing with representative users documented; findings remediated or risk-accepted within agency-set days | Evidence needed — ask the user |

For "No" and "Evidence needed" items, list them in the report under **Process items to confirm** rather than marking Pass or Fail.
