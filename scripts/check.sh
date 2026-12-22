#!/bin/bash
# Everything that must pass before a merge to main. Needs Node and Google Chrome.
set -e
cd "$(dirname "$0")/.."
tools="${TMPDIR:-/tmp}/fomichovapps-check"
export NODE_PATH="$tools/node_modules${NODE_PATH:+:$NODE_PATH}"
node -e 'require.resolve("playwright-core")' 2>/dev/null || npm install --silent --no-audit --no-fund --prefix "$tools" playwright-core@1
node scripts/check.mjs
