#!/usr/bin/env bash
# Renders ../previews/*.png from the built templates and icons, for the README.
# Needs LibreOffice (soffice), Poppler (pdftoppm) and ImageMagick, with the
# fonts in ../fonts installed so the renders use Barlow Condensed and Inter.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
out="$here/previews"
mkdir -p "$out"

soffice --headless --convert-to pdf --outdir "$tmp" "$here"/office/*.dotx "$here"/office/*.potx "$here"/office/*.xltx >/dev/null
cd "$tmp"
pdftoppm -png -r 60 -f 1 -l 1 CarsonLabs-Letterhead.pdf L
pdftoppm -png -r 60 CarsonLabs-Report.pdf R
pdftoppm -png -r 36 CarsonLabs-Presentation.pdf P
pdftoppm -png -r 80 -f 1 -l 1 CarsonLabs-Workbook.pdf W

bg='#E9ECEF'
montage L-1.png R-1.png R-3.png -tile 3x -geometry +12+12 -background "$bg" "$out/word-templates.png"
montage P-*.png -tile 4x -geometry +8+8 -background "$bg" "$out/presentation-template.png"
convert W-1.png -crop 880x260+0+30 +repage -bordercolor "$bg" -border 12 "$out/workbook-template.png"
i="$here/icons"
convert "$i/ios/AppIcon-1024.png" "$i/android/play-store-512.png" "$i/web/icon-maskable-512.png" "$i/web/icon-192.png" \
  -resize 160x160 -bordercolor "$bg" -border 10 +append "$out/app-icons.png"
echo "wrote $(ls "$out" | tr '\n' ' ')"
