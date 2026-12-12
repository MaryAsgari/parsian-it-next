#!/usr/bin/env bash
# Re-renders public/og/default-{fa,en,ar}.png from template-*.html with headless Chrome.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; root="$here/../.."; tmp="$(mktemp -d)"
cp "$here"/template-*.html "$root/public/brand/logo-on-dark.svg" "$root/public/fonts/Estedad/Estedad-wght.woff2" "$tmp/"
for l in fa en ar; do
  google-chrome --headless=new --no-sandbox --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --virtual-time-budget=8000 \
    --screenshot="$root/public/og/default-$l.png" "file://$tmp/template-$l.html"
done
rm -rf "$tmp"
