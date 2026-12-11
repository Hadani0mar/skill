#!/bin/bash
# Bundle every lesson film page. Run from anywhere; installs nothing (npm install in engine/ first).
#   bash skills/teqani-course/scripts/build.sh [21 21e 22 23 ...]
set -e
ENGINE="$(cd "$(dirname "$0")/../engine" && pwd)"
cd "$ENGINE"
# the stageshow kit lives in skills/stageshow/kit and imports react: resolve it from this engine's node_modules
export NODE_PATH="$ENGINE/node_modules"
for f in ${@:-21 21e 22 23}; do
  npx esbuild "src/film$f-main.tsx" --bundle --format=esm --outdir="dist/film$f" \
    --loader:.ttf=file --loader:.woff2=file --loader:.woff=file --jsx=automatic --log-level=error
  echo "built film$f"
done
