# Working rules for this repository

## Review gate after every version

Each prototype version goes to the user for review before any further work.

1. **Finish the version.** Save it as a new file (`name-v2.html` and so on) and never overwrite an earlier version. Run the checks, then commit and push to the working branch.
2. **Give the user a link they can open.** Send:
   - A quick-view link pinned to the pushed commit: `https://raw.githack.com/xiaoqing00/design-prototype/<full-commit-sha>/<folder>/<file>.html`. This works for any branch because the repository is public.
   - The GitHub Pages link (`https://xiaoqing00.github.io/design-prototype/<folder>/<file>.html`), noting that it works only once the branch is merged to `main`.
   - A short summary: what changed, the check verdict and the counts by severity, plus any placeholders or assumptions.
3. **Stop and wait for approval.** Do not start the next version or the next step until the user says the version is approved.
4. **If the user asks for changes,** make them in the next version and go back to step 1.
5. **Once the user approves,** ask whether to continue to the next step. Name the step (for example, build the next pages, a compliance report, or an ODC handoff pack) and give two or three options, the recommended one first. Do nothing more until the user says yes.
