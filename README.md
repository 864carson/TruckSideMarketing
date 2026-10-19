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
| `src/pages/` | Home, Features (overview, five feature pages, every feature), Pricing, Resources, Switch, Customers, legal placeholders, 404 |
| `src/pages/es/` | Every page in Spanish, under `/es` with Spanish slugs (`/es/precios`, `/es/funciones/...`, `/es/recursos`, `/es/cambiarse`, `/es/clientes`, `/es/legal/...`). The 404 is one page in both languages |
| `src/i18n/` | Spanish: the shared components' strings, which pages have a Spanish version, and the plan features and every feature (`features.es.ts`) in Spanish |
| `public/` | Favicons and the web manifest, copied from `kit/brand/icons/web` |

## Launch switches

`launch` in `src/config/site.ts` keeps these off the site until they can be claimed (`kit/brief/claims-and-compliance.md`):

| Switch | Turn on when | What appears |
|---|---|---|
| `quickbooksTwoWay` | PR #209 is deployed and run against a real QuickBooks sandbox company | Payments page block and the pricing row for Crew Pro two-way sync |
| `customerScheduleUpdates` | PR #211 is merged and deployed | The "No more 'when are you coming?' calls" block on Home and Scheduling, and the pricing row |
| `googleReviewRequests` | The RightHandyman branch `ccr-fd15399f-v449lm` (Google review requests) is merged and deployed | The "Ask for the review while they're happy" block (with its screenshot) on Payments and Pagos, the "On every plan" item and FAQ on Pricing and Precios, and the plan and feature rows |
| `customerStories` | There are real quotes with name, company, town and permission | Customers in the nav (the page itself is noindex until then) |
| `appStoreBadges` | Both apps are in the stores | Not built yet |

## Spanish pages

Every page has a Spanish version under `/es` with a Spanish slug; each Spanish page names its English page at the top, and the two are kept in step. To add a page:

1. Add the English page and `src/pages/es/<slug>.astro` with the same sections.
2. Add the pair to `pagePairs` in `src/i18n/index.ts`. That adds the `hreflang` links, points the header's language switch at it, and makes Spanish nav links go to it. Until a page has a pair, Spanish pages link to the English one with `hreflang="en"`.

The Spanish copy uses "usted" and the app's own words (`packages/i18n` in the app repo): cotización, cuadrilla, lista de precios, puestos. Plan names stay in English. Screenshots on Spanish pages come from `kit/screenshots/product-flows-es` (the app in Spanish), with Spanish alt text (`altEs`) from `src/lib/screens.ts`.

## Still to do

- Production domains (`PUBLIC_SITE_URL`, `PUBLIC_APP_URL`). The defaults are placeholders.
- Privacy, terms and SMS terms text. The pages exist as noindex placeholders, left out of the sitemap.
- A Spanish speaker's review of the Spanish copy.
- Hosting and deploy.
