# TruckSide marketing kit

Everything from the TruckSide app repo (864carson/RightHandyman, branch with PR #211 (customer schedule updates), 2026-10-16) that a marketing website needs: brand, design tokens, fonts, product facts, pricing, the full feature list, real screenshots and the rules for what we can claim.

Start with `brief/product-brief.md`, then `style-guide/README.md` (its "Marketing site and materials" section is the site spec).

| Folder | What's in it |
|---|---|
| `brief/` | **product-brief.md** (what TruckSide is, the 4 pillars with their features, proof points) · **pricing-and-plans.md** (prices, seats, caps, features by plan) · **feature-list.md** (all 135 features by app and area) · **claims-and-compliance.md** (what not to claim, SMS/TCPA, legal pages) · **site-plan-and-app-links.md** (pages, which screenshots go where, sign-up/log-in links, SEO terms) |
| `style-guide/` | The product style guide: voice, color, type, layout, components, marketing site patterns, print, with 14 reference images |
| `brand/` | Logo (light, dark, black, white; SVG + PNG), the D mark, favicons and web manifest, iOS and Android app icons, the TruckSide Office theme and Word/PowerPoint/Excel templates. See `brand/README.md`. `brand/carson-labs/` is the parent company: logo, icons, Office theme and Word/PowerPoint/Excel templates (see its README) |
| `design-tokens/` | `tokens.css` (the `--ts-*` CSS variables the apps use), `base.css` (the web apps' base styles), and the token source (`src/`) |
| `fonts/` | Barlow Condensed 400/600/700 (headlines) and Inter 400/600 (body), latin woff2, SIL Open Font License. `fonts/desktop/` has TTF/OTF installs for the Office templates |
| `screenshots/` | 58 real product screens on sample data (phone and desktop; the newest are the customer schedule updates screens). **INDEX.md** says what each shows, which to use where, and which not to publish |
| `data/` | `plans.json`, `plan-features.json`, `features.json` (generated from the app's code) and the original feature inventory spreadsheet (from Oct 12, before #200, #209 and #211: use `features.json` for current plans) |
| `CLAUDE.md` | Guidance for Claude (and people) working on the site. Put this kit in the new repo as `kit/` and move `CLAUDE.md` to the repo root; it refers to `kit/...` paths |

## What changed in this version

- **Email and password (TruckSide #267, 2026-10-30).** Owners can sign up, and anyone can sign in, with an email address and a password; no Google or GitHub account needed. F001 reworded, F146-F147 added (145 in all); the site plan's Start free and Log in rows say so. The Privacy Policy and SMS terms copies match the app's 2026-10-30 versions (passwords kept only as a one-way hash; password sign-in listed among the ways a team signs in).
- **Two-step sign-in and breached passwords (TruckSide #268, 2026-10-30).** Signing in can also take a code from an authenticator app, with recovery codes for a lost phone, and a new password that has shown up in a data breach (Have I Been Pwned) is refused. F148-F150 added (148 in all). No legal page changes: only the first 5 characters of a password's hash go to Have I Been Pwned, never the password.
- **Lawn care screenshots (2026-10-30).** Seven new screens on sample data, each in English and Spanish: `crew-measure-mowing`, `crew-skip-visit`, `crew-new-job-recurring`, `admin-stop-season`, `admin-skip-visit`, `admin-prepay-from-season`, `admin-minimum-per-visit` (see `screenshots/INDEX.md`). The landscaping pages use four of them: mowing in Measure, the season, skipping a visit and the pre-pay offer. Taken from RightHandyman with the click-through fixes in #263.
- **Lawn care (RightHandyman PRs #259-#261, 2026-10-30).** Skipping a visit (office and crew app) with an optional text to the customer, seasons on weekly and bi-weekly stops (every other week from a fall day), mowing priced per 1,000 sq ft in Measure, a minimum per visit for recurring maintenance ($35 to start, Solo Founder), and pre-pay plan offers filled in from the season. `data/features.json` and the feature list: F140 reworded, F142-F145 added, 143 in all; Spanish in `src/i18n/features.es.ts`. The product brief (pillars 1-3), the landscaping pages (`/landscaping`, `/es/jardineria`: two new sections) and the landscaping trade card say so. No new screenshots yet.
- **Hardscape and irrigation pages (2026-10-29).** `/hardscape` (`/es/paisajismo-duro`) and `/irrigation` (`/es/riego`), next to the landscaping page; the home page and the footer link all three. New crew app screens `crew-measure-wall.png` and `crew-zone-template.png` (Spanish in `crew-es/`), and the paver screen retaken with RightHandyman #258. The product brief now lists the starter templates and items by trade, and says there's no irrigation calculator.
- **For landscapers page (2026-10-29).** `/landscaping` and `/es/jardineria` sell the trades work: the price book quote, the Measure calculators, starter price books and contract terms by trade, with stop rate badges, pre-pay season plans and rain day. Linked from the home page and the footer. Two new crew app screens on sample data, `screenshots/crew-pricebook-quote.png` and `crew-measure-pavers.png`, with Spanish in `screenshots/crew-es/`. The site plan lists the page.
- **Other trades (RightHandyman PRs #253-#256, 2026-10-29).** Each company says what work it does (drainage, landscaping, hardscape, irrigation) at sign-up. That picks its starter price book and adds a contract term per trade. The crew app quotes any trade from the price book, with landscaping and hardscape calculators, and recurring maintenance no longer asks for an 811 locate by default. `data/features.json` and the feature list: F001, F006, F031, F046 and F047 reworded, F140 (calculators) and F141 (price book quote) added, 139 in all; Spanish in `src/i18n/features.es.ts`; one bullet in the product brief (pillar 1). The app's inventory now has F139 (your own texting number) too, so the ids match.
- **Emergency call-outs (RightHandyman PRs #223 and #224, Crew Pro).** When an emergency pulls a crew off its route, two taps on the crew app's Today screen move that crew's remaining stops to the front of the next workday and text those customers the company's own emergency message; finished stops stay. New plan feature `emergency_callouts` (Crew Pro) in `data/plan-features.json`, F136 and F137 in `data/features.json` and the feature list (137 in all), the product brief (pillar 3, proof point: 2 taps, flow D10), pricing, the site plan, and claims-and-compliance (how to describe it). New screens `product-flows/D10-01.png`, `D10-02.png` and `product-flows-es/D10-01.png`.
- **Export your data (RightHandyman PR #220).** The owner can download everything the company has as one .zip (Settings › Company), on every plan: the easy way out that makes trying TruckSide safe. Added as F135 to `data/features.json` and the feature list, to the product brief, to claims-and-compliance (how to describe it), and two new screens in English and Spanish (`admin-export-data.png` desktop and `admin-export-data-phone.png`, Spanish in `admin-es/`), in TruckSide's own colors.
- **Google review requests (RightHandyman branch `ccr-fd15399f-v449lm`, 2026-10-19).** At the end of every project the customer gets one text with the company's Google review link, on every plan. Added to the product brief (pillar 2), pricing (Free Starter, so every plan), the feature list (3 new features, 134 in all), the site plan, and claims-and-compliance (no review gating or incentives, no promised results). Two new admin screenshots, in English and Spanish (`admin-review-request-sent.png`, `admin-review-request-settings.png`).

### Earlier

- **Customer schedule updates (PR #211).** From the deposit to the first day, the homeowner gets a booking confirmation (every plan), "still on the schedule" texts, a site-prep checklist a week before, a 48-hour confirmation with the time and weather, and the crew's "On my way" text with an ETA (Solo Founder). Added to the product brief (pillar 3), pricing, the feature list (4 new features, 131 in all), the site plan, and claims-and-compliance (how to describe it: not "live tracking", weather is US only). Three new admin screenshots.
- QuickBooks two-way sync is built (Crew Pro). It's off the "don't claim" list, and the kit says how to describe it accurately. Plans, features and the data files are regenerated (no feature is "not built" any more). There's a new screenshot of its settings card.

## Colors

UT Orange #FF8200 (actions) · Dark Slate #1C242B · Night Slate #121826 · Off-White #F4F6F8 · Emerald Mint #D1FAD1 · Deep Purple #4C1D95. Use the tokens in `design-tokens/tokens.css` rather than hex values.

## Decisions still open

1. Production domains for the marketing site and the app (sign-up and log-in links depend on it).
2. When the iOS and Android apps will be in the stores (no badges until then).
3. Privacy policy, terms and SMS terms text (none exist yet).
4. Customer quotes and photos for the proof band (none yet; don't invent them).
5. ~~Screenshots in TruckSide's own colors~~: done. The product-flow screens were re-run with `--no-branding` (all but the homeowner pages, the company website and S1-05, which show the white-label branding on purpose).
6. When to headline QuickBooks two-way sync (Crew Pro). It's merged (PR #209); wait until it's deployed and run once against a real QuickBooks sandbox company. `brief/claims-and-compliance.md` says how to describe it.
7. When to headline customer schedule updates. Built (PR #211); wait until it's merged and deployed. Good candidate for a home page block: "No more 'when are you coming?' calls."
8. When to headline Google review requests. Built on the RightHandyman branch `ccr-fd15399f-v449lm`; wait until it's merged and deployed. Screenshots of its settings card and the job page's Review request card are in `screenshots/` and `screenshots/admin-es/`.
9. When to headline Export your data. Built in RightHandyman PR #220; wait until it's merged and deployed (`launch.dataExport`).

## Keeping it current

Pricing and features change in the app repo. To refresh: `src/config/subscriptionTiers.js` (prices), `src/lib/billing/featureGating.js` (which plan has what), `src/config/featureInventory.js` (the feature list), `assets/brand/`, `docs/style-guide/`, `packages/theme/`, and `node clickthrough/run.js` for new screenshots (`clickthrough/output/screens/`; add `--spanish` for the same screens in Spanish in `screens-es/`, which go in `screenshots/product-flows-es/`). TruckSide staff can also move features between plans on the admin site (Platform › Plan features), so check there before changing the pricing page.
