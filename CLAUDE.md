# TruckSide marketing site

The public site that sells TruckSide (the app is in 864carson/TruckSide, formerly RightHandyman) to drainage and landscaping contractors. TruckSide was called DrainBid until October 2026. The logo in `kit/brand` is the shovel route mark and the TruckSide wordmark (October 2026), built in the app repo; screenshots in `kit/screenshots` taken before then still show the old logo.

## Sources of truth

- `kit/style-guide/README.md` is the spec: voice, colors, type, layout, and the "Marketing site and materials" section (site structure, hero, feature blocks, proof band, pricing cards, final CTA). When a design and the guide disagree, the guide wins.
- `kit/brief/` has the facts. Don't state a feature, number or price that isn't there or in `kit/data/*.json`.
- `kit/brief/claims-and-compliance.md` lists what never to claim (made-up stats, store badges before launch, "$49/month") and how to describe QuickBooks two-way sync (Crew Pro; not "real-time") and the customer schedule updates (not "live tracking"; weather is US only) accurately.

## Rules

- Colors and spacing come from `kit/design-tokens/tokens.css` (`--ts-*` variables). Light theme; dark-slate bands allowed for hero and final CTA.
- Headlines: Barlow Condensed Bold, 48-72 px, at most 8 words. Body: Inter 400/600, 17 px minimum. Self-host the fonts in `kit/fonts/`.
- One orange primary button per section: "Start free". It goes to the app's `/signup`.
- Name is always "TruckSide" (one word, capital T and S), never "the TruckSide" and never the old name, DrainBid.
- Copy: short, concrete, benefit first, "you", no hype words, no emoji (social posts: at most one), sentence case.
- Money in headlines: whole dollars ("$39/month"). Prices come from `kit/data/plans.json`.
- Screenshots: only from `kit/screenshots/` (or new ones on sample data), in a phone frame for phone screens, with alt text. Never real customer data. Don't use S1-03 or S1-11.
- Accessibility: WCAG AA contrast, real text (no text in images), alt text, keyboard focus visible, works at 320 px wide.
- Bilingual is a selling point: plan for Spanish pages.
- The footer needs privacy, terms and SMS terms pages.
