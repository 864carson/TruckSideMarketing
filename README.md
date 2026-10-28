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
| `public/` | Favicons and the web manifest, copied from `kit/brand/icons/web` |

## Deploy (Cloudflare Pages)

The site is static, so Cloudflare Pages serves `dist/` directly. No adapter or server is needed.

One-time setup, in the Cloudflare dashboard:

1. **Workers & Pages > Create > Pages > Connect to Git**, and pick `864carson/DrainBidMarketing`.
2. Build settings:
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Production branch: `main`
3. **Settings > Variables and Secrets**, for both Production and Preview:
   - `PUBLIC_SITE_URL`: the site's own URL, e.g. `https://drainbid.com`
   - `PUBLIC_APP_URL`: the admin site, e.g. `https://admin.drainbid.com`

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
| `customerStories` | There are real quotes with name, company, town and permission | Customers in the nav (the page itself is noindex until then) |
| `appStoreBadges` | Both apps are in the stores | Not built yet |

## Still to do

- Production domains (`PUBLIC_SITE_URL`, `PUBLIC_APP_URL`). The defaults are placeholders.
- Privacy, terms and SMS terms text. The pages exist as noindex placeholders, left out of the sitemap.
- Spanish pages (at least Home and Pricing).
- Screenshots in DrainBid's own colors. The kit's screens show the sample company's brown chrome.
- Reports page screenshots (Rate audit, Dashboard).
- Connect the repo to Cloudflare Pages (see Deploy above), then add the custom domain once it's bought.
