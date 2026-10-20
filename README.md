# DrainBid marketing site

The public site that sells DrainBid to drainage and landscaping contractors. It's a static [Astro](https://astro.build) site. The brand, facts, prices and screenshots come from `kit/` (the DrainBid marketing kit). Read `CLAUDE.md` before changing copy.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build static files to dist/
npm run preview   # serve dist/
```

Needs Node 22+. Copy `.env.example` to `.env` to set the domains.

## Where things live

| Path | What |
|---|---|
| `kit/` | The marketing kit, as delivered: style guide, brief, brand, tokens, fonts, data, screenshots. Treat it as read-only and refresh it from the app repo (`kit/README.md`, "Keeping it current") |
| `src/config/site.ts` | Links into the app (`PUBLIC_APP_URL`), navigation, and **launch switches** for features that are built but not ready to headline |
| `src/lib/plans.ts` | Prices and plan features, read from `kit/data/*.json`. No prices are typed anywhere else |
| `src/lib/screens.ts` | Every screenshot the site may use, with its alt text. S1-03 and S1-11 aren't listed, so they can't be used |
| `src/styles/global.css` | Imports `kit/design-tokens/tokens.css` and the self-hosted fonts from `kit/fonts` |
| `src/legal/` | Terms of Service and Privacy Policy (copied from the app's `src/legal`, keep them the same) and the SMS terms. `details.ts` holds the company details still to fill in |
| `src/components/` | The style guide's page patterns: `Hero`, `FeatureBlock`, `ProofBand`, `PricingCards`, `FinalCta`, and `Screenshot` (phone frame or browser window) |
| `src/pages/` | Home, Features (overview, five feature pages, every feature), Pricing, Resources, Switch, Customers, legal pages, 404 |
| `public/` | Favicons and the web manifest, copied from `kit/brand/icons/web` |

## Launch switches

`launch` in `src/config/site.ts` keeps these off the site until they can be claimed (`kit/brief/claims-and-compliance.md`):

| Switch | Turn on when | What appears |
|---|---|---|
| `quickbooksTwoWay` | PR #209 is deployed and run against a real QuickBooks sandbox company | Payments page block and the pricing row for Crew Pro two-way sync |
| `customerScheduleUpdates` | PR #211 is merged and deployed | The "No more 'when are you coming?' calls" block on Home and Scheduling, and the pricing row |
| `customerStories` | There are real quotes with name, company, town and permission | Customers in the nav (the page itself is noindex until then) |
| `appStoreBadges` | Both apps are in the stores | Not built yet |

## Still to do

- Production domains (`PUBLIC_SITE_URL`, `PUBLIC_APP_URL`). The defaults are placeholders.
- Legal details: contact email, mailing address, governing-law state, court venue and retention period, in `src/legal/details.ts` and the app's `src/legal/details.js`. Until they're filled in, the legal pages show `[TBD: ...]`, say they're a draft, and stay noindex and out of the sitemap; filling in the last one publishes them. Have a lawyer review the text before launch.
- Spanish pages (at least Home and Pricing).
- Screenshots in DrainBid's own colors. The kit's screens show the sample company's brown chrome.
- Reports page screenshots (Rate audit, Dashboard).
- Hosting and deploy.
