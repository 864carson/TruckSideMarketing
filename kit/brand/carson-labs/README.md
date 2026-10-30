# Carson Labs brand assets

Carson Labs, LLC is the company that makes TruckSide. Its logo is the nameplate: CARSON over a thin steel-blue rule and LABS, on a light riveted plate.

Every logo here is pure vector shapes (Barlow Condensed converted to outlines). No fonts are needed, so the SVGs render the same everywhere.

## Where it goes

The parent brand is quiet. Use it for company and legal material: the legal line in the TruckSide footer, letterhead, business cards, email signatures, the company's own profiles, investor material.

Don't put it in the TruckSide site header, the apps, or anything homeowners see, and don't combine it with the TruckSide logo in one lockup. Write "LLC" only in legal text, never in the logo.

## Colors
Steel Blue #1E5A8A (the one accent) · Deep Steel #17324D · Pale Blue #DCEBF7 · Dark Slate #1C242B (text) · Off-White #F4F6F8 (the plate) · Steel #5B6470 / #9AA4AF / #D5DAE0

Light first: white pages and slides, the Off-White plate, one steel-blue accent. No orange (TruckSide's) and no Deep Purple, so the parent brand never reads as a darker TruckSide.

## Which file to use
- logo/carsonlabs-logo-light: Off-White plate with a Steel 200 hairline, on white or light backgrounds
- logo/carsonlabs-logo-dark: the same plate without the hairline, on dark backgrounds
- logo/carsonlabs-logo-black / -white: one-color outlined plate (engraving, stamps, embroidery, shirts)
- logo/carsonlabs-logo-horizontal-light / -dark: one-line plate for headers, footers and letterhead
- mark/carsonlabs-mark-light / -dark / -black: the CL plate, for avatars (48 px and up)
- mark/carsonlabs-mark-small: steel-blue CL plate without rivets or rule, for 32 px and below. A light plate disappears that small, so the favicon and app icons are steel blue too
- Prefer the SVGs on the web. Use the PNGs (logos 600/1200/2400 px wide, marks 256/512/1024) where SVG isn't accepted.

## Clear space and minimum size
Keep clear space around the logo equal to the height of LABS's letters plus the rule gap (about a quarter of the plate height). Smallest sizes: stacked logo 120 px / 30 mm wide, horizontal logo 160 px wide, mark 24 px. Below 32 px use mark-small.

## Icons
Every icon is drawn from mark/carsonlabs-mark-light.svg's geometry on a Steel Blue plate: Off-White letters, a Pale Blue rule and Deep Steel rivets. A light plate would vanish on a home screen or a browser tab.

![Carson Labs app icons: iOS, Google Play, maskable web and web](previews/app-icons.png)

**Web.** Copy icons/web/* into the site's public root, then add to `<head>`:
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#1E5A8A">
```
favicon.ico has 16/32/48; favicon-32.png, icon-192.png and icon-512.png are the plate; icon-maskable-512.png is full-bleed Steel Blue with the letters inside the safe zone (no rivets, which a circle mask would cut).

**iOS.** icons/ios/AppIcon-1024.png goes in Assets.xcassets > AppIcon (single-size). No transparency and square corners, because iOS adds the rounding; the rivets are pulled in so the rounding never clips them.

**Android.** Copy each mipmap-*/ folder into app/src/main/res/ and reference them from res/mipmap-anydpi-v26/ic_launcher.xml:
`<adaptive-icon><background android:drawable="@mipmap/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>`.
The foreground is the letters and rule only, inside the 66 dp safe zone. icons/android/play-store-512.png is the Google Play listing icon.

## Theme
| File | What it is |
|---|---|
| `theme/Carson Labs.thmx` | Office theme: colors and fonts for Word, PowerPoint and Excel |
| `theme/Theme Colors/Carson Labs.xml`, `theme/Theme Fonts/Carson Labs.xml` | The same colors and fonts as separate files |
| `theme/carsonlabs-tokens.css` | `--cl-*` custom properties for a Carson Labs web page |
| `theme/carsonlabs-tokens.json` | The same values, plus the Office slot mapping, for anything else |

Office theme slots: Text/Background dark 1 Dark Slate, light 1 White, dark 2 Deep Steel, light 2 Off-White. Accents in chart order: 1 Steel Blue, 2 Steel 500, 3 Steel 300, 4 Deep Steel, 5 Steel 200, 6 Pale Blue. Hyperlinks Steel Blue. Headings Barlow Condensed, body Inter.

To apply the theme to any file: Design > Themes > Browse for Themes (PowerPoint), Design > Themes > Browse (Word), Page Layout > Themes > Browse (Excel), and pick the .thmx. To have it in the Themes gallery, copy it to `%APPDATA%\Microsoft\Templates\Document Themes` (Windows) or `~/Library/Group Containers/UBF8T346G9.Office/User Content/Themes` (Mac).

Contrast: every text color the templates use passes WCAG AA on its background (checked by the build). Steel 300, Steel 200 and Pale Blue are never text on white.

## Office templates
| File | Use it for |
|---|---|
| `office/CarsonLabs-Letterhead.dotx` | Letters. Follows the product style guide's letterhead layout: logo 1.6 in top left, contact block top right, a 3 pt Steel Blue rule, letter body from 1.75 in, recipient block lined up for a #10 window envelope, mark and page number on continuation pages, legal name in the footer |
| `office/CarsonLabs-Report.dotx` | Reports, memos and investor material: cover page, contents, Heading 1-3, bullets, the Carson Labs Table style, Quote and Caption, "Confidential" footer with page x of y |
| `office/CarsonLabs-Presentation.potx` | 16:9 slides. Layouts: Title Slide (white, with the plate logo), Section Header (Pale Blue), Title and Content, Two Content, Comparison, Title Only, Blank, Content with Caption, Picture with Caption. Seven sample slides show them in use; delete what you don't need |
| `office/CarsonLabs-Workbook.xltx` | Spreadsheets: a monthly budget table with a totals row that grows with it, cell styles (CL Title, CL Heading, CL Note, CL Input, CL Number, CL Total), print setup with the legal name and page numbers, and a Read me sheet with the palette |

![Letterhead, report cover and report body](previews/word-templates.png)
![Presentation template slides](previews/presentation-template.png)
![Workbook template](previews/workbook-template.png)

Double-click a template to start a new file from it. To have it under File > New > Personal, copy it to `Documents\Custom Office Templates` (Windows) or `~/Library/Group Containers/UBF8T346G9.Office/User Content/Templates` (Mac). Google Docs, Slides and Sheets can't open template files: open the template in Office, save as .docx/.pptx/.xlsx, then upload.

Bracketed text (`[Street address]`, `[Title]`) is a placeholder: fill in the company's real address, phone and website once, re-save the template, and share that copy. Don't invent details for it.

Rules that carry over from the style guide: one accent color, sentence case, short concrete copy, no orange, and the Carson Labs and TruckSide logos never share a lockup. "LLC" appears only in the legal footer.

## Fonts
kit/fonts/desktop has desktop installs for the templates (shared with the TruckSide templates): BarlowCondensed-Bold.ttf (Latin, from the kit's web font) and Inter Regular, Italic, SemiBold, Bold and Bold Italic. Both are free under the SIL Open Font License (kit/fonts/OFL-*.txt). Install them before using the templates: double-click each file and choose Install (Windows) or Install Font (Mac). Without them Office substitutes another font and headings lose their condensed look. Embed fonts (File > Options > Save > Embed fonts) when sending an editable file to someone who may not have them, or send a PDF.

## Rebuilding
The icons, theme and templates are generated by the scripts in kit/brand/build (shared with TruckSide), so change the source and rebuild rather than editing the files by hand:
```bash
node kit/brand/build/build-carsonlabs-icons.mjs         # icons/ (Playwright + ImageMagick)
python3 kit/brand/build/build-theme.py carsonlabs       # theme/
python3 kit/brand/build/build-office.py carsonlabs      # office/ (python-docx, python-pptx, openpyxl)
kit/brand/build/build-previews.sh carsonlabs            # previews/ (LibreOffice, Poppler, ImageMagick)
```
Colors and fonts live in kit/brand/build/brand.py (`CARSON_LABS`); the build fails if a text pairing drops below WCAG AA.
