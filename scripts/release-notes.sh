#!/usr/bin/env bash
# Print the CHANGELOG.md section for one version.
# Usage: scripts/release-notes.sh 0.3.0
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION="${1:?version}"
NOTES="$(awk -v v="$VERSION" '
  /^## / { if (found) exit; if ($2 == v) { found = 1; next } }
  found { print }
' CHANGELOG.md)"
if [[ -z "${NOTES//[[:space:]]/}" ]]; then
  NOTES="No changelog entry for ${VERSION}. Add a \"## ${VERSION} — <date>\" section to CHANGELOG.md."
fi
printf '%s\n' "$NOTES"
