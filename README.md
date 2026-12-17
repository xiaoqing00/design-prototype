# Design Buddy (v0.3.0)

A Claude plugin that helps Singapore Government design teams design, code, check, fix and hand off digital services that follow:

- **SGDS v3**: Singapore Government Design System (`@govtechsg/sgds-web-component`)
- **WCAG 2.2 Level AA**
- **Digital Service Standards (DSS)**, part of IM8, including the High Impact / Others profiles
- **SS 618** older-adult design themes (advisory)
- **UX heuristics and content design**

Target build platform: **OutSystems Developer Cloud (ODC)**. Power Apps is on the roadmap.

Designs made with the buddy live in a separate repo: [quinnie-zhang/design-prototype](https://github.com/quinnie-zhang/design-prototype), under `designs/`.

## Install

### From GitHub, no download (Claude Code)
This repo is a plugin marketplace called `quinnie-design-tools`. Because the repo is private, sign in to GitHub on your machine once:
```bash
gh auth login && gh auth setup-git
```
Then, in a Claude Code session:
```
/plugin install design-buddy --marketplace quinnie-zhang/design-buddy
```
Or from your shell:
```bash
claude plugin marketplace add quinnie-zhang/design-buddy
claude plugin install design-buddy@quinnie-design-tools
```

**Get the latest version:**
- Once: `claude plugin marketplace update quinnie-design-tools`, then `claude plugin update design-buddy@quinnie-design-tools`
- Automatically: in Claude Code, open `/plugin` › **Marketplaces** › `quinnie-design-tools` and turn on auto-update

Users only receive a release when `version` in `.claude-plugin/plugin.json` changes, so bump it with every release.

### As a file (Claude app)
```bash
./scripts/package.sh          # creates dist/design-buddy.plugin
```
Then add `dist/design-buddy.plugin` in Claude (Explore › Plugins › Add › Upload plugin, if your organization allows plugins). Or ask Claude to package and send it to you.

### For a whole Team or Enterprise organization
An owner can go to **Organization settings › Plugins & skills › Add › Sync from GitHub** and pick this repo. Members then get the plugin without needing GitHub access, and it can re-sync automatically on every push to `main`.

## Skills

| Skill | Use it to |
|---|---|
| **`/design-buddy:buddy`** | **Start here.** Describe what you need; the buddy picks and chains the right skills (e.g. code → verify → fix) |
| `/design-buddy:code` | Turn a user story, brief or screenshot into a compliant HTML/CSS prototype using SGDS components and tokens |
| `/design-buddy:verify` | Check a screenshot, HTML file or Figma link against the rulebook |
| `/design-buddy:fix` | Generate a corrected version with a change log |
| `/design-buddy:report` | Produce a shareable compliance report (scorecards, findings, WCAG matrix, DSS checklist) |
| `/design-buddy:odc-handoff` | Package a prototype for ODC developers: theme CSS, build map, acceptance criteria |
| `buddy-rulebook` | Shared rules used by all skills (loaded automatically) |
| `sgds-*` (13 skills) | GovTech's official SGDS skills, bundled unchanged |

Typical flow: **user story → code → verify → fix → (test with users) → report → odc-handoff**

## Rulebook
Version **1.1 (December 2026)**, in `skills/buddy-rulebook/references/`:
- **INTL** `intl/wcag22-aa.md`: the 55 WCAG 2.2 A/AA criteria (12 Dec 2024 version), mapped to DSS IDs
- **SG** `sg/dss-controls.md`: DSS BD, TL, TX, PR, UU controls (DSS control catalog)
- **SG** `sg/dss-profiles.md`: control levels 0/1/2 for High Impact (≥1M visits a year) and Others
- **SG** `sg/ss618-older-adults.md`: older-adult checks OA-1 to OA-10, based on SS 618:2016 themes
- **SG** `sg/im8-notes.md`: IM8 context, AI-use rules, IM8 Reform security catalog pointer
- **SGDS** `sgds/sgds-rules.md`: what to check for SGDS 3.34.0 use
- **UX** `ux/ux-heuristics.md`: usability, content and form rules
- `severity.md`: severity levels, scoring and verdicts
- `sources.md`: every source, with its version, date and URL

**Rulebook owner:** _[Quinnie]_. Review the sources each quarter; when SGDS, the DSS or WCAG changes, update the reference file and `sources.md`, bump the rulebook version, and note it in [CHANGELOG.md](CHANGELOG.md).

## Adding or changing skills
See [CONTRIBUTING.md](CONTRIBUTING.md).

## Scripts
- `skills/code/scripts/build_sgds_css.sh`: compiles one static stylesheet (SGDS tokens + foundation + only the `sgds:` utilities used) for prototypes and the ODC theme. Needs Node/npm.
- `skills/verify/scripts/html_audit.py`: static HTML checks and a contrast-ratio helper. Python 3, standard library only.
- `scripts/package.sh`: builds `dist/design-buddy.plugin`.

## Limits
- Results are an **AI-assisted pre-implementation design check**, not a certified accessibility audit or DSS sign-off.
- Keyboard behaviour, focus, screen-reader output and performance need the built product: use automated scanning (e.g. Oobee), manual assistive-technology testing, and usability testing with representative users.
- Use dummy data only. Follow IM8 and your agency's AI-use policy.

## Third-party content
The `sgds-*` skills are copied unchanged from GovTech's `sgds-web-component` repository (v3.34.0, https://github.com/GovTechSG/sgds-web-component), MIT License; see `licenses/SGDS-MIT-LICENSE.txt`. To refresh them, copy `skills/` from a newer release of that repository.
