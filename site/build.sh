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
"$ENGINE/mathstruct/site.sh" "$HERE" "$CONTENT" "$@"

# Project sites live at their repository's name, and GitHub Pages paths are case-sensitive:
# mathstruct.org/sophia would be a 404 next to mathstruct.org/Sophia/. site/redirects/ holds a
# redirect page for each lowercase spelling, copied into the output as it is (the engine would turn
# an index.html in content/ into a page of its own).
OUT="$HERE/public"
for arg in "$@"; do [[ "$arg" == --* ]] || OUT="$arg"; done
cp -r "$HERE/redirects/." "$OUT/"

# The front page is not from the vault: landing/ is an Astro site whose pages replace the
# engine's (plus its bundles in /assets/ and the logo). Every other page stays the engine's.
# Preview it on its own with `npm run dev` in landing/.
LANDING="$HERE/../landing"
if [[ -z "${SKIP_LANDING:-}" ]]; then
  (cd "$LANDING" && { [[ -d node_modules ]] || npm ci --no-audit --no-fund; } && npx astro build --silent)
  cp -r "$LANDING/dist/." "$OUT/"
  # Astro builds landing/src/pages/zh/index.astro to zh.html (build.format is "file"); the Chinese
  # front page belongs at /zh/, so move it to where GitHub Pages serves it from
  mv "$OUT/zh.html" "$OUT/zh/index.html"
  # the same for the people index (src/pages/people/index.astro): people.html next to the people/
  # folder would never be served, so it replaces the engine's people/index.html instead
  mv "$OUT/people.html" "$OUT/people/index.html"
  mv "$OUT/zh/people.html" "$OUT/zh/people/index.html"
  # the same for the Instruments pages (src/pages/instruments/index.astro): /instruments/ with its
  # trailing slash serves a directory index, and the subpages under it are addressed without one
  mkdir -p "$OUT/instruments"
  mv "$OUT/instruments.html" "$OUT/instruments/index.html"
  # and its German copy (src/pages/de/instruments/index.astro): /de/instruments/
  mkdir -p "$OUT/de/instruments"
  mv "$OUT/de/instruments.html" "$OUT/de/instruments/index.html"
fi
