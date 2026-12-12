#!/usr/bin/env bash
# Groups src/icons into one folder per icon family, merges metadata into one
# <family>.json, normalises pointers.jsonl. Safe to run any number of times.
#   bash tooling/organise.sh            organise src in place
#   bash tooling/organise.sh --check    change nothing, exit 1 if src is not organised
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
exec node tooling/organise.js "$@"
