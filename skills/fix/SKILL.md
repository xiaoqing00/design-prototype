---
name: fix
description: Generates a corrected version of a design that resolves Design Buddy findings — fixed HTML/CSS, fixed Figma frames, or a compliant HTML rebuild of a screenshot — with a change log tied to rule IDs. Use when the user says "fix it", "generate the fixed version", "make it compliant", "correct these issues", or after verify reports findings.
---

# Fix a design

## 1. Get the findings
If `verify` has not run on this screen in the conversation, run the verify workflow first. Fix Critical, then Major, then Minor. Leave Advisory items unless asked.

## 2. Fix by input type

**HTML / CSS / code**
- Work on a copy; never overwrite the user's original. Name it `<original-name>-fixed.html`.
- Follow the bundled SGDS skills: replace custom markup with `<sgds-*>` components ([sgds-components](../sgds-components/SKILL.md)), hardcoded values with SGDS tokens or `sgds:` utilities ([sgds-utilities](../sgds-utilities/SKILL.md), [sgds-theming](../sgds-theming/SKILL.md)), and add the mandatory chrome from [sgds-getting-started](../sgds-getting-started/SKILL.md) Step 4.
- Keep the content, structure and intent. Do not redesign beyond what the findings require; list any larger suggestions separately.
- Re-run `python3 ${CLAUDE_PLUGIN_ROOT}/skills/verify/scripts/html_audit.py <fixed-file>` and open the page in a browser if one is available, to confirm the fixes and that nothing new broke.

**Figma**
- Load the Figma `figma-use` skill before any `use_figma` call. Duplicate the frame (suffix "– Fixed") and apply fixes there; never edit the original frame. Swap to SGDS UI Kit instances and SGDS variables. Ask before writing to a file the user didn't say you could change.

**Screenshot / image**
- There is no source to edit. Rebuild the screen as compliant HTML with the `code` skill, matching layout and content, and say clearly that it is a rebuild.

## 3. Change log
Deliver alongside the fixed file:

| # | Finding | Rule | Change made | Before → After |

Then list anything **not fixed** and why (needs content from the user, needs a live build to confirm, out of scope).

## 4. Deliver
Send the fixed file to the user. Offer `report` for a before/after compliance report, or `odc-handoff` to package it for OutSystems ODC.
