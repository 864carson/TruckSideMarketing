# TruckSide marketing site

The public site that sells TruckSide to drainage and landscaping contractors. It's a static [Astro](https://astro.build) site. The brand, facts, prices and screenshots come from `kit/` (the TruckSide marketing kit). Read `CLAUDE.md` before changing copy.

## Handoff: where things stand (2026-10-28)

Start here if you're picking this up. The rest of this README covers each part in depth.

**State.** Every page is built in English and Spanish, with the free calculators and the legal pages. It isn't hosted yet: the setup is ready for Cloudflare Pages and only needs connecting (Deploy, below). The Build check runs on every pull request.

**To launch the site, in order:**
1. **Connect Cloudflare Pages** (Deploy, steps 1-3). The site then goes live on its `*.pages.dev` address, kept out of search.
2. **Buy the domain and set it** (#2; the app repo's #50): Cloudflare custom domain, then `PUBLIC_SITE_URL` and `PUBLIC_APP_URL`.
3. **Legal details and review**: fill in `src/legal/details.ts` here *and* the app's `src/legal/details.js` with the same values, then a lawyer reviews the text. The legal pages say "draft" and stay out of search until then.
4. **Plausible** (Analytics, below), once the domain is set.
5. **A Spanish speaker reviews the Spanish copy.**

**Launch switches wait on the app being live.** Each switch's condition is in the table below. Most say "merged and deployed". The app PRs they name are merged now, but the app isn't hosted yet (app repo #51), so none can be turned on until it is and the feature has been tried there. `emergencyCallouts` is already on: before the site goes live, check the app is live too, or turn it off. Texting numbers have their own checklist in the app repo (`docs/twilio-go-live.md`).

**Rules that matter** (all in `CLAUDE.md`, which wins over anything else):
- Facts, prices and features come only from `kit/` (`kit/brief/`, `kit/data/*.json`). `kit/brief/claims-and-compliance.md` lists what never to say. A new fact goes into the kit first, from the app repo.
- One orange "Start free" button per section, to the app's `/signup`. Name is always "TruckSide".
- Every English page has a Spanish twin under `/es` (Spanish pages, below).
- The calculators' math is copied from the app. With the app repo checked out next to this one (`../RightHandyman`), run `npm run test:calculators` after changing either side.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build static files to dist/
npm run preview   # serve dist/
npm run test:calculators  # check the calculators' math against the app repo (../RightHandyman)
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
| `src/pages/es/` | Every page in Spanish, under `/es` with Spanish slugs (`/es/precios`, `/es/funciones/...`, `/es/recursos`, `/es/cambiarse`, `/es/clientes`, `/es/legal/...`). The 404 is one page in both languages |
| `src/lib/calculators/`, `src/components/calculators/` | The free calculators under `/resources/calculators` (French drain materials, drainage slope, markup and margin) and `/es/recursos/calculadoras`. The math is ported from the app (`packages/takeoff`, `src/services/takeoffCosting.js`, `estimateCalculations.js`); keep it in step, and run `npm run test:calculators` with the app repo checked out next to this one after changing either side. Words are in `src/i18n/calculators.ts` |
| `src/i18n/` | Spanish: the shared components' strings, which pages have a Spanish version, and the plan features and every feature (`features.es.ts`) in Spanish |
| `public/` | Favicons and the web manifest, copied from `kit/brand/icons/web` |

## Deploy (Cloudflare Pages)

The site is static, so Cloudflare Pages serves `dist/` directly. No adapter or server is needed.

One-time setup, in the Cloudflare dashboard:

1. **Workers & Pages > Create > Pages > Connect to Git**, and pick `864carson/TruckSideMarketing`.
2. Build settings:
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Production branch: `main`
3. **Settings > Variables and Secrets**, for both Production and Preview:
   - `PUBLIC_SITE_URL`: the site's own URL, e.g. `https://truckside.com`
   - `PUBLIC_APP_URL`: the admin site, e.g. `https://admin.truckside.com`
   - `PUBLIC_PLAUSIBLE_SCRIPT_URL`: optional, Production only (see Analytics)

   Both default to those placeholders when unset. Node comes from `.node-version` (22).
4. When the domain is bought: **Custom domains > Set up a domain**. If the domain is on Cloudflare, it adds the DNS record itself. Then set `PUBLIC_SITE_URL` to it and redeploy.

After that:

- Every push to `main` deploys to production.
- Every pull request gets a preview link, posted on the pull request by Cloudflare. Preview links aren't indexed by search engines.
- Missing pages get `404.html` (from `src/pages/404.astro`). Pages serves it automatically.
- `public/_headers` sets response headers: long caching for `_astro/`, and `noindex` on the `*.pages.dev` address so only the real domain shows up in search.
- The **Build** GitHub Action (`.github/workflows/build.yml`) runs `npm run build`, which includes `astro check`, on every pull request, so a broken page shows up before merge.

## Launch switches

`launch` in `src/config/site.ts` keeps these off the site until they can be claimed (`kit/brief/claims-and-compliance.md`):

| Switch | Turn on when | What appears |
|---|---|---|
| `quickbooksTwoWay` | PR #209 is deployed and run against a real QuickBooks sandbox company | Payments page block and the pricing row for Crew Pro two-way sync |
| `customerScheduleUpdates` | PR #211 is merged and deployed | The "No more 'when are you coming?' calls" block on Home and Scheduling, and the pricing row |
| `googleReviewRequests` | The RightHandyman branch `ccr-fd15399f-v449lm` (Google review requests) is merged and deployed | The "Ask for the review while they're happy" block (with its screenshot) on Payments and Pagos, the "On every plan" item and FAQ on Pricing and Precios, and the plan and feature rows |
| `dataExport` | RightHandyman PR #220 (Export your data) is merged and deployed | The "Leave any time with your data" block on Switch and Cambiarse, the "Export all your data" line and "What if TruckSide isn't for me?" FAQ on Pricing and Precios, and the feature on Every feature and Todas. Screenshots: `admin-export-data` (desktop) and `admin-export-data-phone`, English and Spanish |
| `emergencyCallouts` | RightHandyman PR #224 (emergency call-outs on Crew Pro) is merged and deployed | The "Emergency call? Clear the day in 2 taps" block (Crew Pro) on Scheduling and Agenda, the Crew Pro plan row on Pricing and Precios, and F136-F137 on Every feature and Todas. Screenshots: D10-02 (English), D10-01 (Spanish) |
| `customerStories` | There are real quotes with name, company, town and permission | Customers in the nav (the page itself is noindex until then) |
| `appStoreBadges` | Both apps are in the stores | Not built yet |
| `ownTextingNumber` | RightHandyman #234 is done: `docs/twilio-go-live.md` in the app repo, through a real local and a real toll-free registration approved | The "Your own texting number" row and FAQ answer on Pricing and Precios, and F139 on Every feature and Todas |
| `ownStripeAccount` | Production runs `PAYMENTS_MODE=connect` (app PAY-01) after a full Stripe test-mode run, with the new Terms live | Payments and Pagos page blocks, the 0.5% fee note under the plans, the card payments FAQ answers and a "Stripe account I already have" answer, the every-plan row, F138 on Every feature, and the connect versions of the Terms and Privacy Policy, in English and Spanish |
| `customerSite` | TruckSide #290 and #292 (company websites with the services each company chooses) are merged and deployed, with the customer domain live | The "Your own page for bid requests" and "Show the work you actually do" blocks on Estimates and Cotizaciones, a block on each trade page and its Spanish twin, the reworded "On every plan" item and the "Do I get a website?" FAQ on Pricing and Precios, F018's new wording and F159 on Every feature and Todas. Screenshots: `homeowner-company-website` and `admin-website-services` (desktop crop), English and Spanish; also `homeowner-company-website-services` |

## Spanish pages

Every page has a Spanish version under `/es` with a Spanish slug; each Spanish page names its English page at the top, and the two are kept in step. To add a page:

1. Add the English page and `src/pages/es/<slug>.astro` with the same sections.
2. Add the pair to `pagePairs` in `src/i18n/index.ts`. That adds the `hreflang` links, points the header's language switch at it, and makes Spanish nav links go to it. Until a page has a pair, Spanish pages link to the English one with `hreflang="en"`.

The Spanish copy uses "usted" and the app's own words (`packages/i18n` in the app repo): cotización, cuadrilla, lista de precios, puestos. Plan names stay in English. Screenshots on Spanish pages come from `kit/screenshots/product-flows-es` (the app in Spanish), with Spanish alt text (`altEs`) from `src/lib/screens.ts`.

## Analytics

The site uses [Plausible](https://plausible.io). It sets no cookies and stores no personal data, so there's no cookie banner. It shows who visits by country, device, browser, referrer and campaign (UTM tags), not by name.

What you get:

| Report | Where in Plausible |
|---|---|
| Visitors, page views, visit duration, bounce rate | Top graph |
| Time on page and scroll depth per page | Top pages (built in, nothing to set up) |
| Sources and campaigns | Top sources |
| Countries, devices, browsers | Locations, Devices |
| Clicks to other sites | Goal "Outbound Link: Click" |
| "Start free" and "Log in" clicks, by `placement` | Goals "Start free" and "Log in" |

`placement` is the link's `data-cta` attribute: `header`, `menu` (phone menu), `hero`, `final-cta`, `pricing-<plan key>`, `footer`. Give any new "Start free" or "Log in" link one. Spanish visits are the pages under `/es`; filter Top pages by `/es` to see them.

To turn it on:

1. Add the site in Plausible with the production domain.
2. In Site settings › Site installation, turn on **Outbound links**, then copy the script URL (`https://plausible.io/js/pa-….js`).
3. Set `PUBLIC_PLAUSIBLE_SCRIPT_URL` to it in the hosting environment and rebuild. Without it the site loads no analytics.
4. In Site settings › Goals, add custom events `Start free` and `Log in`. In Site settings › Custom properties, add `placement`.

Plausible ignores `localhost`, so `npm run dev` doesn't count. Sign-ups themselves happen in the app, so the site counts clicks on "Start free", not finished sign-ups. The Privacy Policy names Plausible (section 2 and the providers in section 4).

## Still to do

- Production domains (`PUBLIC_SITE_URL`, `PUBLIC_APP_URL`). The defaults are placeholders.
- Legal details: contact email, mailing address, governing-law state, court venue and retention period, in `src/legal/details.ts` and the app's `src/legal/details.js`. Until they're filled in, the legal pages show `[TBD: ...]`, say they're a draft, and stay noindex and out of the sitemap; filling in the last one publishes them. The Spanish legal pages (`/es/legal/...`) stay placeholders, noindex and out of the sitemap until legal supplies its own translation. Have a lawyer review the text before launch.
- A Spanish speaker's review of the Spanish copy.
- Connect the repo to Cloudflare Pages (see Deploy above), then add the custom domain once it's bought.
- A Plausible account and `PUBLIC_PLAUSIBLE_SCRIPT_URL` (see Analytics).
