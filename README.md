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
| `src/components/` | The style guide's page patterns: `Hero`, `FeatureBlock`, `ProofBand`, `PricingCards`, `FinalCta`, and `Screenshot` (phone frame or browser window) |
| `src/pages/` | Home, Features (overview, five feature pages, every feature), Pricing, Resources, Switch, Customers, legal pages (each links to the document on the app site), 404; `es/`: Home and Pricing in Spanish |
| `src/i18n/` | Shared text in English and Spanish (`ui.ts`: header, footer, buttons, plan cards; which pages exist in both languages) and the plan features in Spanish. A plan feature without Spanish stops the build |
| `public/` | Favicons and the web manifest, copied from `kit/brand/icons/web` |

## Launch switches

`launch` in `src/config/site.ts` keeps these off the site until they can be claimed (`kit/brief/claims-and-compliance.md`):

| Switch | Turn on when | What appears |
|---|---|---|
| `quickbooksTwoWay` | PR #209 is deployed and run against a real QuickBooks sandbox company | Payments page block and the pricing row for Crew Pro two-way sync |
| `customerScheduleUpdates` | PR #211 is merged and deployed | The "No more 'when are you coming?' calls" block on Home and Scheduling, and the pricing row |
| `customerStories` | There are real quotes with name, company, town and permission | Customers in the nav (the page itself is noindex until then) |
| `appStoreBadges` | Both apps are in the stores | Not built yet |
| `ownStripeAccount` | Production runs `PAYMENTS_MODE=connect` (app PAY-01) after a full Stripe test-mode run, with the new Terms live | Payments page block, the 0.5% fee note under the plans, the two pricing FAQ answers, the "every plan" row, and F138 on Every feature |

## Still to do

- Production domains (`PUBLIC_SITE_URL`, `PUBLIC_APP_URL`). The defaults are placeholders.
- Legal review of the Terms, Privacy Policy and SMS terms (kept in the app repo, `src/legal/`). The site's pages link to them and stay noindex.
- More Spanish pages (Features next). Home and Pricing are in Spanish at `/es/` and `/es/precios`; a native speaker should review them.
- Screenshots in DrainBid's own colors. The kit's screens show the sample company's brown chrome.
- Reports page screenshots (Rate audit, Dashboard).
- Hosting and deploy.
