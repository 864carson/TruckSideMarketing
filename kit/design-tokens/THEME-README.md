# @truckside/theme

The TruckSide design tokens, shared by the web sites (`apps/web`) and the
mobile app (`apps/mobile`). Plain TypeScript with no dependencies. The apps
link it with `"@truckside/theme": "file:../../packages/theme"` and compile the
source directly, so there is no build step.

| File | What's in it |
|---|---|
| `src/palette.ts` | The raw brand colors, plus derived shades that keep text readable |
| `src/themes.ts` | `light` and `dark`: semantic roles (`action`, `onAction`, `surface`, `tones.success`…) that apps actually use |
| `src/tokens.ts` | Spacing, radius, type scale, 52px minimum tap target |
| `src/status.ts` | Which badge tone and label each API status gets (`statusStyle('estimate', 'approved')` → mint "Approved") |
| `css/tokens.css` | The same tokens as `--ts-*` CSS custom properties, for the web. Generated, don't edit |

```bash
npm run build:css   # regenerate css/tokens.css after changing a token
npm test            # WCAG contrast checks, status coverage, tokens.css up to date
```

Needs Node 22.18+ (runs the TypeScript directly). When the API adds a
status, add it to `src/status.ts` and to the list in the "cover every
status" test.
