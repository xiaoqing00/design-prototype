#!/usr/bin/env bash
# Build dist/design-buddy.plugin from this repo.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist
rm -f dist/design-buddy.plugin
zip -qr dist/design-buddy.plugin .claude-plugin skills licenses README.md -x "*.DS_Store"
VERSION="$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' .claude-plugin/plugin.json)"
echo "Built dist/design-buddy.plugin (version ${VERSION})"
