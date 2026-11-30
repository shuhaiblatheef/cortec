#!/usr/bin/env bash
# Downloads every image the site uses from cortec-me.com into assets/images/
# Then set IMG_BASE = "local" in assets/js/data.js so the site uses the local copies.
#
# Usage (from the repo root):   bash scripts/download-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets/images

BASE="https://cortec-me.com/wp-content/uploads/"
# Pull every "YYYY/MM/file.ext" path out of data.js (IMAGES map + client logos)
paths=$(grep -oE '"20[0-9]{2}/[0-9]{2}/[^"]+\.(png|jpg|jpeg|svg|webp)"' assets/js/data.js | tr -d '"' | sort -u)
logos=$(sed -n '/const CLIENT_LOGOS/,/\.map(/p' assets/js/data.js | sed 's/\.map(.*//' \
  | grep -oE '"[A-Za-z-]+"' | tr -d '"' | sed 's#.*#2019/08/&-1-106x75.png#')

ok=0; fail=0
for p in $paths $logos; do
  out="assets/images/$(basename "$p")"
  if [ -s "$out" ]; then ok=$((ok+1)); continue; fi
  if curl -fsSL --retry 2 -o "$out" "$BASE$p"; then ok=$((ok+1)); echo "✓ $p"
  else fail=$((fail+1)); echo "✗ $p"; rm -f "$out"; fi
done
echo "Done: $ok downloaded/present, $fail failed."
echo 'Now set  const IMG_BASE = "local";  in assets/js/data.js'
