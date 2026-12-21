#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
REPO="$PWD"
: "${REP:?Use a new empty output directory}"
[[ -d "$REP" && -z "$(ls -A "$REP")" ]] || exit 1
REP="$(cd "$REP" && pwd)"
export REP
unset CREATOR_WORKSPACE
python3 -B tests/workspace.py
python3 -B tests/package.py "$REP/Creator-OS.zip"
fresh=$(mktemp -d)
trap 'rm -rf "$fresh"' EXIT
unzip -q "$REP/Creator-OS.zip" -d "$fresh"
cd "$fresh/Creator OS"
test ! -e workspace
python3 -B studio.py read |python3 -c "import json,sys; d=json.load(sys.stdin); assert not any(d['counts'].values()) and not d['hasProfile'] and 'profile' not in d"
node "$REPO/tests/smoke.cjs"
test ! -e workspace
