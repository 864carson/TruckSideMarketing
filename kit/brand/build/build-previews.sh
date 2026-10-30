#!/usr/bin/env bash
# Renders each brand's previews/*.png from its built templates and icons, for the READMEs.
#   kit/brand/build/build-previews.sh [truckside] [carsonlabs]
# Needs LibreOffice (soffice), Poppler (pdftoppm) and ImageMagick, with the
# fonts in kit/fonts/desktop installed so the renders use Barlow Condensed and Inter.
set -euo pipefail
brand_dir="$(cd "$(dirname "$0")/.." && pwd)"
bg='#E9ECEF'

render() {
  local here="$1" key="$2" tmp out
  tmp="$(mktemp -d)"
  out="$here/previews"
  mkdir -p "$out"
  soffice --headless --convert-to pdf --outdir "$tmp" "$here"/office/*.dotx "$here"/office/*.potx "$here"/office/*.xltx >/dev/null 2>&1
  (
    cd "$tmp"
    pdftoppm -png -r 60 -f 1 -l 1 "$key-Letterhead.pdf" L
    pdftoppm -png -r 60 "$key-Report.pdf" R
    pdftoppm -png -r 36 "$key-Presentation.pdf" P
    pdftoppm -png -r 80 -f 1 -l 1 "$key-Workbook.pdf" W
    montage L-1.png R-1.png R-3.png -tile 3x -geometry +12+12 -background "$bg" "$out/word-templates.png"
    montage P-*.png -tile 4x -geometry +8+8 -background "$bg" "$out/presentation-template.png"
    convert W-1.png -crop 880x260+0+30 +repage -bordercolor "$bg" -border 12 "$out/workbook-template.png"
  )
  rm -rf "$tmp"
  echo "$key: $(ls "$out" | tr '\n' ' ')"
}

app_icons() {
  local i="$1/icons" out="$1/previews"
  convert "$i/ios/AppIcon-1024.png" "$i/android/play-store-512.png" "$i/web/icon-maskable-512.png" "$i/web/icon-192.png" \
    -resize 160x160 -bordercolor "$bg" -border 10 +append "$out/app-icons.png"
}

for name in "${@:-truckside carsonlabs}"; do
  for n in $name; do
    case "$n" in
      truckside) render "$brand_dir" TruckSide ;;
      carsonlabs) render "$brand_dir/carson-labs" CarsonLabs; app_icons "$brand_dir/carson-labs" ;;
      *) echo "unknown brand: $n" >&2; exit 1 ;;
    esac
  done
done
