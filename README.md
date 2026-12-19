# Design prototypes

## Digital Delivery Hub: IT department portal for Agile, low-code and AI products

A staff portal (sidebar app) where officers request new digital products, track the product portfolio, and govern Agile, low-code (OutSystems ODC) and AI work. It uses dummy data only, and nothing is sent anywhere.

| Page | Open in your browser | Source |
|---|---|---|
| Prototype v5 (latest, compliance fixes) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v5.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v5.html) | [files](it-portal/) |
| Sign-in page (v5) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v5-signin.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v5-signin.html) | |
| Prototype v4 (SGDS icons added) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v4.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v4.html) | [files](it-portal/) |
| Sign-in page (v4) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v4-signin.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v4-signin.html) | |
| Prototype v3 | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v3.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v3.html) | [files](it-portal/) |
| Sign-in page (v3) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v3-signin.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v3-signin.html) | |
| Compliance dashboard (checks v3) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v3-compliance-dashboard.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v3-compliance-dashboard.html) | Ready with fixes: 0 Critical, 4 Major, 7 Minor, 2 Advisory |
| Prototype v2 | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v2.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v2.html) | [files](it-portal/) |
| Sign-in page (v2) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v2-signin.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v2-signin.html) | |
| Prototype v1 | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/it-portal/it-portal-v1.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/it-portal/it-portal-v1.html) | [files](it-portal/) |

### Page map

| # | Page | Who uses it | What it does | Built in |
|---|---|---|---|---|
| 1 | Home | Everyone | Quick actions, products at a glance, your tasks, updates | v1 |
| 2 | New request | Any officer | Before you start, 4 steps (the need, approach, data and risk, check your answers), then success or failure page | v1 |
| 3 | My requests | Requesters | Drafts and submitted requests, with reference numbers and status | v1 |
| 4 | Product portfolio | Everyone | Search and filter every product by approach and stage, with an empty state | v1 |
| 5 | Product detail | Product teams | About, delivery (sprints), compliance gates, and team | v1 |
| 6 | Agile delivery | Delivery leads, teams | Team health this sprint, ceremonies, definition of done | v1 |
| 7 | Low-code apps | Low-code developers | Reusable ODC modules, app environments, platform guardrails | v1 |
| 8 | AI use cases | Everyone, AI Governance | AI use case register with risk and human oversight, approved AI tools | v1 |
| 9 | Approvals | Reviewers | Reviews waiting for you, and done | v1 |
| 10 | Guides and standards | Everyone | Playbooks, guardrails, checklists, training | v1 |
| 11 | Help and contact | Everyone | Service desk, office hours, common questions | v1 |
| 12 | Sign in and access denied | Everyone | Staff single sign-on; a clear page when a role is missing | v2 |
| 13 | AI risk assessment form | Product owners, AI Governance | The full risk questionnaire with a live risk-level preview, and the reviewer's decision screen | v2 |
| 14 | Low-code environment request | Low-code developers | Ask for an ODC development, test or production environment | v2 |
| 15 | Reports | Management | Portfolio health, delivery trends, AI risk over time, spend, with a table for every chart and a CSV download | v3 |
| 16 | Administration | Portal admins | Users and roles, divisions, checklists and templates | v3 |
| 17 | Notifications and profile | Everyone | Alerts, email preferences, your roles | v3 |
| 18 | System pages | Everyone | Page not found, service error, session timeout | v2 |

To see other states in v2 and v3, add one of these after `.html` in the address: `?fail` (request not sent), `?role=requester` (no access to Approvals, Reports or Administration) or `?timeout` (session timeout warning). Go to `#error` for the service error page, or any unknown address such as `#xyz` for page not found.

Built with SGDS web components 3.34.0. Charts in v3 use Apache ECharts 5.6.0 with the SGDS data-visualisation palette.

## Register a bus and driver

A 4-step SGDS prototype: bus details, driver details, documents, check your answers, then a confirmation page. It uses dummy data only, and nothing is sent anywhere.

| Page | Open in your browser | Source |
|---|---|---|
| Prototype v4 (latest) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/bus-registration/bus-registration-v4.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/bus-registration/bus-registration-v4.html) | [files](bus-registration/) |
| Prototype v3 | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/bus-registration/bus-registration-v3.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/bus-registration/bus-registration-v3.html) | |
| Compliance dashboard (checks v2) | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/bus-registration/bus-registration-compliance-dashboard.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/bus-registration/bus-registration-compliance-dashboard.html) | [dashboard](bus-registration/bus-registration-compliance-dashboard.html) |
| Prototype v2 | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/bus-registration/bus-registration-v2.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/bus-registration/bus-registration-v2.html) | |
| Prototype v1 | [GitHub Pages](https://xiaoqing00.github.io/design-prototype/bus-registration/bus-registration-v1.html) · [Quick view](https://raw.githack.com/xiaoqing00/design-prototype/main/bus-registration/bus-registration-v1.html) | |

- **GitHub Pages** links work once Pages is turned on in Settings → Pages (branch `main`, folder `/ (root)`).
- **Quick view** links work now, through the third-party raw.githack.com service, which serves the files from `main` as they are. It can lag a few minutes behind a new push.
- To see the failure page, add `#fail` to the end of the address before you submit. To see the session timeout warning (v4), add `#timeout`.

Built with SGDS web components 3.34.0.
