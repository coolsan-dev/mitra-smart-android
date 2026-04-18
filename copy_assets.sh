#!/usr/bin/env bash
# Syncs the latest Mitra Smart web assets into the SDK's bundled assets folder.
# Run this whenever mitra-smart-v2/ files change, before building the AAR.
set -euo pipefail

SRC="$(cd "$(dirname "$0")/../mitra-smart-v2" && pwd)"
DEST="$(cd "$(dirname "$0")/mitrasmart-sdk/src/main/assets/mitrasmart" && pwd)"

FILES=(widget.html screen_order.html screen_setup.html screen_d3.html screen_d7.html db.js)

echo "Syncing assets: $SRC → $DEST"
for f in "${FILES[@]}"; do
  cp "$SRC/$f" "$DEST/$f"
  echo "  ✓ $f"
done
echo "Done. ${#FILES[@]} files copied."
