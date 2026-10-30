# Site plan and links into the app

## Pages (from the style guide)

Home · Features (Estimates, Payments, Scheduling and crews, Crew app, Reports) · Pricing · Customers · Resources · Log in · **Start free** (primary, orange). Footer: product links, company, support, privacy, terms, SMS terms.

Suggested mapping of pages to content in this kit:

| Page | Content | Screenshots (`../screenshots/product-flows/`) |
|---|---|---|
| Home | Promise, 4 pillars, proof band, pricing teaser, final CTA | D3-03 or D3-05 (hero, phone), D4-02, D1-01, D7-04 |
| Features › Estimates | Pillar 1 | D3-03, D3-04, D3-05, D5-04, D5-06, D4-01 |
| Features › Payments | Pillar 2, plus QuickBooks (one way on Solo Founder, two-way on Crew Pro) and the Google review request at the end of every project (every plan) | D4-03, D7-04, D7-05, D6-05, admin-quickbooks-two-way.png, admin-review-request-sent.png |
| Features › Scheduling and crews | Pillar 3, plus the automatic customer updates from deposit to first day (a strong "no more 'when are you coming?' calls" block) and emergency call-outs (Crew Pro) | D1-01, D8-02, D10-01, D10-02, D2-03, D2-04, D2-06, admin-customer-updates-log.png, admin-schedule-update-settings.png |
| Features › Crew app | Offline, English/Spanish, big buttons | D1-01, D1-02, D1-03, D7-03 |
| Features › Reports | Pillar 4 | D9-01 to D9-03; crops: `../screenshots/admin-stops-under-target.png`, `admin-stop-rate-badges.png`, `admin-rate-audit.png`, `admin-business-overview.png` |
| Pricing | `pricing-and-plans.md`, `../data/plans.json` | — |
| Switching from Jobber/Yardbook | Import flow | S1-14 |
| For landscapers (`/landscaping`, Spanish `/es/jardineria`) | Other trades: price book quote from a template, Measure calculators, starter price book and contract terms by trade, plus recurring-work features (stop rate badges, pre-pay season plans, rain day) | crew-pricebook-quote, crew-measure-pavers (`../screenshots/`), admin-stop-rate-badges, D8-02 |
| Hardscape (`/hardscape`, Spanish `/es/paisajismo-duro`) | Paver and wall calculators, paver patio template, photo change orders, 811 log, progress billing (Crew Pro), deposits, the hardscape contract term | crew-measure-wall, crew-measure-pavers, D6-02, D2-04, D4-03 |
| Irrigation (`/irrigation`, Spanish `/es/riego`) | Sprinkler zone template and starter items, minimum charge, photo change orders, 811 log, pre-pay season plans, route optimization (Crew Pro), the irrigation contract term. No irrigation calculator: don't promise one | crew-zone-template, D6-05, D2-03, D1-01 |

Spanish: the product is fully bilingual and many crews and homeowners prefer Spanish. Consider a Spanish version of at least Home and Pricing.

## Links into the app

Production domains aren't set anywhere in the app repo yet (the README uses `admin.truckside.com` and `app.truckside.com` only as examples). Decide them, then:

| Button | Goes to |
|---|---|
| Start free | `https://<admin domain>/signup`. Self-serve sign-up: company name, company ID, then an email and password (a code emailed to confirm it) or Google or GitHub; starts on Free Starter |
| Log in | `https://<admin domain>/` (sign in with email and password, Google, GitHub, or a texted/emailed 6-digit code; Forgot password emails a code; anyone with two-step sign-in on then enters the code from their authenticator app; or a passkey, with Face ID, Touch ID, Windows Hello or a fingerprint and no company ID). `?tenant=<company-id>` pre-fills the company ID |
| Get the app | App Store / Google Play once published |
| Pricing "Choose plan" | Sign-up first; paid plans are bought inside the app (Settings › Plan & billing, Stripe Checkout). There's no public checkout link |

App-side settings to update when the domains are chosen: `OAUTH_REDIRECT_URIS`, `BILLING_RETURN_URLS`, `PUBLIC_APP_URL` (see the app repo's README and `.env.example`). The admin site's "Powered by TruckSide" footer on homeowner pages should link to the marketing site.

**Company websites** (TruckSide #290 and #292): every company gets its own website at `<company-id>.<customer domain>` (a domain of its own, e.g. `truckside.site`; not bought yet). It shows the company's logo and colors, the services it chose in Settings › Website (from a standard list for its trades, reworded and reordered, plus its own), in English and Spanish, and the "Request a bid" form. Every plan. No prices on it, ever, and no custom domains yet. Its "Powered by TruckSide" footer links to the marketing site tagged `utm_source=customer-site&utm_medium=referral&utm_campaign=powered-by` (Spanish visitors to `/es/`). On the site only with `launch.customerSite`.

## SEO starting points

drainage contractor software, French drain estimate app, drainage estimating software, landscaping estimate app, mulch calculator, paver estimate app, retaining wall block calculator, irrigation estimate app, sprinkler repair pricing, lawn care pre-pay plans, yard drainage bid, contractor text-to-pay, Jobber alternative for drainage, Yardbook alternative, 811 locate photo log, software para contratistas de drenaje.
