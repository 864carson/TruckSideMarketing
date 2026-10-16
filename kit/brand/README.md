# DrainBid brand assets

How to use these (clear space, color pairings, type, print and signage) is in the [product style guide](../../docs/style-guide/README.md).

Every logo and icon here is pure vector shapes. No fonts are needed, so the SVGs render the same everywhere.

## Colors
UT Orange #FF8200 · Dark Slate #1C242B · Night Slate #121826 · Off-White #F4F6F8 · Emerald Mint #D1FAD1 · Deep Purple #4C1D95

## Which file to use
- logo/drainbid-logo-light: on white or light backgrounds
- logo/drainbid-logo-dark: on dark backgrounds
- logo/drainbid-logo-black / -white: one-color printing (decals, shirts, stamps)
- mark/: the D symbol alone, for tight spaces and avatars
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
