# Adding or changing skills

The quickest route: ask Claude, e.g. *"Add a `critique` skill to Design Buddy"*. Claude clones this repo, writes and tests the skill, bumps the version and opens a pull request.

To do it by hand, follow the steps below.

## 1. New skill or new rule?

| You want | Put it in |
|---|---|
| A new **rule or standard** (a DSS control, an agency guideline) | A file in `skills/buddy-rulebook/references/<intl \| sg \| sgds \| ux>/`, listed in `skills/buddy-rulebook/SKILL.md` and `sources.md`. Every skill picks it up. |
| A new **thing the buddy does** (critique, IA, Power Apps handoff) | A new folder in `skills/` |
| A new **design system** | A rule file in the rulebook, plus a folder in the design-prototype repo |

## 2. Create the folder
```
skills/<skill-name>/
├── SKILL.md          required
├── references/       optional: longer guides, checklists, templates
└── scripts/          optional: code the skill runs
```
Use lowercase kebab-case names. Don't edit the `sgds-*` folders: they are GovTech's, copied unchanged.

## 3. Write SKILL.md
```markdown
---
name: critique
description: Gives structured design feedback on hierarchy, clarity, flow and consistency. Use when the user says "critique this", "review my design", "what do you think of this screen".
---

# Critique a design

## 1. Load the rules
Read [buddy-rulebook](../buddy-rulebook/SKILL.md), especially UX heuristics.

## 2. Steps
1. …

## 3. Output
…

## 4. Next step
Offer `fix` or `report`.
```
- The `description` decides when Claude uses the skill: include the phrases people actually say.
- Write the body as instructions to Claude ("Read…", "Check…"), not as documentation for people.
- Keep `SKILL.md` short. Put long checklists in `references/`.
- Point to the rulebook rather than copying rules into the skill.

## 4. Connect it to `buddy`
Add a row for the new skill to the intent table in `skills/buddy/SKILL.md`, and remove it from that file's "Not available yet" list, so `/design-buddy:buddy` can route to it.

## 5. Test
- Try the trigger phrases in Claude and check the skill is picked.
- Run it on a real design, e.g. `designs/bdvl-bus-licence` in the design-prototype repo.
- For skills that output HTML, run `python3 skills/verify/scripts/html_audit.py <file>` and render the page.

## 6. Release
1. Bump `version` in `.claude-plugin/plugin.json` (new skill: minor, e.g. 0.2.2 → 0.3.0; fixes: patch). Without a bump, nobody receives the change.
2. Add a `## <version> — <date>` section to CHANGELOG.md, and add any new skill to the README table.
3. Open a pull request and merge it to `main`.
4. The **Release plugin** GitHub Action then publishes a Release `v<version>` with the changelog notes and `design-buddy.plugin` attached. People watching Releases get an email; Claude Code users with auto-update get it on their next session.

## Roadmap
`critique`, `copy` → `discover`, `ideate`, `ux-strategy`, `info-architecture` → `scan` (live URL) → `powerapps-handoff`.
