# TruckSide brand assets

**The TruckSide logo (October 2026).** The mark is the *shovel route*: a T-grip shovel whose grip is the T, whose shaft bends like the road to the next stop, and which ends in the spade. The wordmark is "TruckSide" in Barlow Condensed Bold, outlined to vector shapes.

The logo, mark and icon files are built in the app repo (864carson/TruckSide, `assets/brand/build`: `build_brand.py`, then `rasterize.js`) and copied here under the same names; change them there, never by hand. The Office templates are rebuilt from them with `build/build-office.py`, and their previews with `build/build-previews.sh`.

How to use these (clear space, color pairings, type, print and signage) is in the [product style guide](../../docs/style-guide/README.md).

Every logo and icon here is pure vector shapes. No fonts are needed, so the SVGs render the same everywhere.

## Colors
UT Orange #FF8200 · Dark Slate #1C242B · Night Slate #121826 · Off-White #F4F6F8 · Emerald Mint #D1FAD1 · Deep Purple #4C1D95

## Which file to use
- logo/truckside-logo-light: on white or light backgrounds
- logo/truckside-logo-dark: on dark backgrounds
- logo/truckside-logo-black / -white: one-color printing (decals, shirts, stamps)
- mark/: the shovel route mark alone, for tight spaces and avatars
- Prefer the SVGs on the web. Use the PNGs (600/1200/2400 px wide) where SVG isn't accepted.

## Web: copy icons/web/* into your site's public root, then add to <head>
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#1C242B">
```

## iOS
icons/ios/AppIcon-1024.png goes in Assets.xcassets > AppIcon (single-size). It has no transparency and square corners, because iOS adds the rounding itself.
Expo / React Native: set "icon": "./AppIcon-1024.png" in app.json.

## Android
- Copy each mipmap-*/ folder into app/src/main/res/. Reference the files from res/mipmap-anydpi-v26/ic_launcher.xml:
  <adaptive-icon><background android:drawable="@mipmap/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>
- Expo: "android": { "adaptiveIcon": { "foregroundImage": "./mipmap-xxxhdpi/ic_launcher_foreground.png", "backgroundColor": "#1C242B" } }
- icons/android/play-store-512.png is the Google Play listing icon.

## Office theme and templates
For TruckSide's own letters, reports, decks and spreadsheets. Contractor-facing documents (estimates, invoices) come from the app, not these.

| File | Use it for |
|---|---|
| `theme/TruckSide.thmx` | Office theme for Word, PowerPoint and Excel; `theme/Theme Colors` and `theme/Theme Fonts` hold the same colors and fonts as separate files |
| `office/TruckSide-Letterhead.dotx` | Letters, laid out as the style guide's "Letterhead (US Letter, portrait)": light logo 1.6 in top left, contact block top right, a 4 pt UT Orange rule, body from 1.75 in, recipient block lined up for a #10 window envelope, mark and page number on continuation pages |
| `office/TruckSide-Report.dotx` | Reports and partner or investor material: cover, contents, Heading 1-3, bullets, the TruckSide Table style (Dark Slate header), Quote with an orange bar, "Confidential" footer with page x of y |
| `office/TruckSide-Presentation.potx` | 16:9 slides as the style guide asks: Dark Slate title slides with the dark logo, Off-White content slides, 28 pt body text. Layouts: Title Slide, Section Header (Night Slate), Title and Content, Two Content, Comparison, Title Only, Blank, Content with Caption, Picture with Caption; seven sample slides |
| `office/TruckSide-Workbook.xltx` | Spreadsheets: a monthly budget in dollars with a totals row that grows with the table, cell styles (DB Title, DB Heading, DB Note, DB Input, DB Number, DB Total), print setup, and a Read me sheet with the palette |

![TruckSide letterhead, report cover and report body](previews/word-templates.png)
![TruckSide presentation template slides](previews/presentation-template.png)
![TruckSide workbook template](previews/workbook-template.png)

Theme colors: dark 1 Dark Slate, light 1 White, dark 2 Night Slate, light 2 Off-White. Accents follow the style guide's chart colors, in order: 1 Dark Slate, 2 Deep Purple, 3 Slate 300, then 4 UT Orange, 5 Mint Text, 6 Danger. Charts therefore start slate, purple, gray; make the one bar or line to act on UT Orange by hand, and use Mint Text and Danger only for above and below target. Hyperlinks are Orange Text (#9A4A00), because UT Orange text on white fails contrast. Headings Barlow Condensed, body Inter.

Orange stays an accent: the letterhead rule, the short rule under slide titles, the quote bar, one highlighted chart series. Never orange text on white, orange fills behind text, or orange for errors.

Install the fonts in kit/fonts/desktop first (Barlow Condensed Bold and Inter, SIL Open Font License), or Office substitutes them. To start a file, double-click the template. To apply the theme to an existing file, use Design > Themes > Browse (Word, PowerPoint) or Page Layout > Themes > Browse (Excel). Google Docs, Slides and Sheets can't open template files: save a .docx/.pptx/.xlsx from Office first. Bracketed text (`[Street address]`) is a placeholder for the real details.

The theme and templates are generated; change kit/brand/build/brand.py (`TRUCKSIDE`) and rebuild instead of editing them by hand:
```bash
python3 kit/brand/build/build-theme.py truckside    # theme/
python3 kit/brand/build/build-office.py truckside   # office/
kit/brand/build/build-previews.sh truckside         # previews/
```
