# Changelog

## 0.3.0 — 17 December 2026
- New `buddy` skill: one entry point, `/design-buddy:buddy`. It works out what you need, gathers context once (transactional, DSS profile, older adults, platform) and chains the right skills, e.g. code → verify → fix. With nothing after the command, it offers a short menu.

## 0.2.2 — 17 December 2026
- Repo is now a plugin marketplace (`quinnie-design-tools`): install and update straight from GitHub with Claude Code.
- Automatic GitHub Releases: every version bump on `main` publishes release notes and a ready-to-install `design-buddy.plugin` file.

## 0.2.1 — 17 December 2026
- `code`: four new rules learned from the BDVL prototype: toggle the `sgds:hidden` class (not only the `hidden` attribute); no `novalidate` on forms that use SGDS validation; use `sgds-alert` instead of `sgds-system-banner` for notices; use `outlined` danger alerts for error summaries.

## 0.2.0 — 17 December 2026 (rulebook 1.1)
- Rulebook grouped into INTL, SG, SGDS and UX.
- Added DSS profiles (High Impact / Others, levels 0/1/2), SS 618:2016 older-adult checks (OA-1 to OA-10), IM8 notes, and `sources.md` with every source's version and URL.
- `verify` and `report` ask for the DSS profile and apply the OA checks.

## 0.1.0 — 17 December 2026 (rulebook 1.0)
- First release: rulebook (WCAG 2.2 AA, DSS, SGDS, UX, severity), skills `code`, `verify`, `fix`, `report`, `odc-handoff`, GovTech's 13 SGDS skills bundled, HTML checker and SGDS CSS build script.
