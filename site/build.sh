#!/usr/bin/env bash
# Build this repository's website with icosahedrite, the engine all MathStruct
# sites share (https://github.com/MathStruct/Icosahedrite). Needs git and Node >= 22.18.
#
#   site/build.sh            # -> site/public/
#   site/build.sh --serve    # live preview on http://localhost:8080, rebuilt as you edit
#
# The engine is cloned into site/.quartz/ (gitignored) and moved to ICOSAHEDRITE_REF on every
# build. To try a change to the engine on this site before pushing it, point ICOSAHEDRITE_DIR
# at your checkout of it: ICOSAHEDRITE_DIR=~/Code/Icosahedrite site/build.sh --serve
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONTENT="$HERE/../content"
ICOSAHEDRITE_REF="${ICOSAHEDRITE_REF:-main}"

ENGINE="${ICOSAHEDRITE_DIR:-$HERE/.quartz}"
if [[ -z "${ICOSAHEDRITE_DIR:-}" ]]; then
  [[ -d "$ENGINE/.git" ]] || git clone -q --depth 1 https://github.com/MathStruct/Icosahedrite.git "$ENGINE"
  if git -C "$ENGINE" fetch -q --depth 1 origin "$ICOSAHEDRITE_REF"; then
    git -C "$ENGINE" checkout -q -f --detach FETCH_HEAD
  else
    echo ">> offline: building with site/.quartz as it is ($(git -C "$ENGINE" rev-parse --short HEAD))"
  fi
fi
# the fonts of the pages in landing/, which the engine builds with the vault (`pages` in
# site.config.ts); installed again when the lockfile is newer
LANDING="$HERE/../landing"
if [[ ! -d "$LANDING/node_modules" || "$LANDING/package-lock.json" -nt "$LANDING/node_modules" ]]; then
  npm ci --prefix "$LANDING" --no-audit --no-fund
fi
"$ENGINE/mathstruct/site.sh" "$HERE" "$CONTENT" "$@"

# Project sites live at their repository's name, and GitHub Pages paths are case-sensitive:
# mathstruct.org/sophia would be a 404 next to mathstruct.org/Sophia/. site/redirects/ holds a
# redirect page for each lowercase spelling, copied into the output as it is (the engine would turn
# an index.html in content/ into a page of its own).
OUT="$HERE/public"
for arg in "$@"; do [[ "$arg" == --* ]] || OUT="$arg"; done
cp -r "$HERE/redirects/." "$OUT/"
