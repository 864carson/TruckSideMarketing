# TruckSide Product Style Guide

Oct 7, 2026 · Michael Carson

## How to use this guide

Everything TruckSide makes follows this guide: the admin site, the customer site, the crew app, every text and email, customer-facing pages, the marketing site, and anything printed. When a design file and this guide disagree, this guide wins. When this guide and the shared design tokens disagree, the tokens win and this guide gets fixed.

**Sources of truth**

| What | Where | Rule |
| --- | --- | --- |
| Colors, spacing, radius, type sizes, touch target | `packages/theme` (`@truckside/theme`) | Apps import tokens; no hex values or pixel sizes typed by hand |
| Status badges (label + tone for every status) | `packages/theme/src/status.ts` | One label per status, everywhere |
| Logos, mark, app icons, favicons | `assets/brand` | Use the files as supplied; never redraw or recolor |
| Web CSS variables | `packages/theme/css/tokens.css` (generated) | Regenerate, never edit by hand |
| Words: voice, terms, templates | This guide, sections Voice and writing through Print | Templates in code must match the wording here |

**Two brands, one system.** TruckSide is the product contractors buy. Their customers, the homeowners, should mostly see the contractor's name, not ours. So:

- Contractor-facing work (admin site, crew app, marketing, TruckSide email to account owners) is branded **TruckSide**.
- Homeowner-facing work (estimate, invoice and payment pages, texts and emails to customers) leads with the **contractor's company name**. TruckSide appears only as a small "Powered by TruckSide" credit, or not at all.
- Both use the same colors, type and components, so everything still feels like one product.

**Words in this guide.** *Must* and *never* are rules; *should* is the default unless there's a reason written down in the pull request; *may* is allowed.

## Brand foundations

TruckSide helps drainage and landscaping contractors bid faster, get paid sooner, and run their crews from a phone that works in a muddy backyard with no signal. Every piece of the brand should feel like a well-made work tool: sturdy, plain, quick, and on the contractor's side.

**The name.** Always *TruckSide*: one word, capital T and capital S. Never Truckside, TRUCKSIDE in running text, Truck Side, or TS. (The product was called DrainBid until October 2026.) In all-caps settings (signs, decals) the logo carries the name, so type is never set in caps to imitate it. It's a proper noun, so no "the" ("Send it from TruckSide", not "from the TruckSide").

**Brand promise.** *Bid it before you leave the driveway, and get paid the day you finish.*

**Who we talk to**

| Audience | Who they are | What they need from us | How we sound |
| --- | --- | --- | --- |
| Owner-operators | Run a 1-10 person drainage or landscaping company; often bid, dig and do the books | Faster bids, fewer unpaid invoices, knowing which jobs make money | Direct, practical, respects their time and money |
| Office staff and admins | Schedule crews, chase payments, answer calls | Clear status, nothing falling through the cracks | Calm, precise, organized |
| Crew members and leads | In the field, gloves on, in sun or rain, often offline | Big buttons, few words, nothing lost | Short commands, no jargon, never blame |
| Homeowners (the contractor's customers) | Paying for work on their property | Trust, a clear price, easy approval and payment | Warm, plain, reassuring, in the contractor's name |

**Personality**

| We are | We are not |
| --- | --- |
| Dependable: things work the same every time | Flashy or trendy |
| Plain-spoken: say it once, in everyday words | Corporate, cute or salesy |
| Field-tough: built for sun, gloves, dirt and dead zones | Delicate, fussy or tiny |
| On the contractor's side: protect their money, time and reputation | Neutral software that leaves them to figure it out |
| Honest about money: every total explained | Vague about fees, prices or what happens next |

**Design principles** (in priority order when they conflict)

1. **Readable outdoors.** High contrast, 17 px body text, nothing important in light grey.
2. **One obvious next step.** Each screen, page, text or email has one primary action, in orange.
3. **Never lose work.** Save first, send when possible, and say so.
4. **Money is exact.** Show the math, round only at the end, always to the cent.
5. **Same thing, same look.** A status, button or term looks and reads the same in every app, page and message.

## Logo and mark

The logo is the mark followed by the TruckSide wordmark (October 2026). The mark is the **shovel route**: a T-grip shovel whose grip is the T, whose shaft bends like the road to the next stop, and which ends in the spade -- the trucks, the routes and the hands-on work. The wordmark is Barlow Condensed Bold in title case, as the name is written. Both are pure vector shapes, the logo about 4 : 1 wide, built by `assets/brand/build` (`build_brand.py`, then `rasterize.js`) and used only from the files in `assets/brand`. The slot in the grip and the line on the spade are cut out of the shape, so the one-color versions keep them on any background.

![Every TruckSide logo and mark variant on its correct background: light logo on White and Off-White, dark logo on Dark Slate and Night Slate, one-color black on orange, one-color white on slate, then the light and dark marks, the iOS and Android app icons, and the favicon at 32 and 16 px](images/01-logos.png)

**Which file, where**

| File | Colors | Use on | Typical uses |
| --- | --- | --- | --- |
| `logo/truckside-logo-light` | Orange mark, Dark Slate "Truck", Deep Purple "Side" | White, Off-White or light photos | Marketing site header, letterhead, email to account owners, documents |
| `logo/truckside-logo-dark` | Orange mark, Off-White "Truck", Orange "Side" | Dark Slate, Night Slate or dark photos | Admin sidebar, app chrome, dark slides, vehicle wraps on dark paint |
| `logo/truckside-logo-black` / `-white` | One color | Anywhere only one ink is possible | Decals, embroidery, screen-printed shirts, rubber stamps, fax |
| `mark/truckside-mark-*` | The shovel route mark alone | Spaces too small or too square for the wordmark | Avatars, social profile images, app icon, favicon, watermark |
| `icons/web`, `icons/ios`, `icons/android` | Prepared app and browser icons | As named | Install exactly as `assets/brand/README.md` describes |

Prefer SVG on screens. Use the PNGs (600, 1200 or 2400 px wide) only where SVG isn't accepted, picking the smallest that's still at least twice the display size.

**Clear space.** Keep empty space around the logo equal to half the height of the mark on every side. Nothing (text, photo edges, other logos, a page edge) enters it.

**Minimum sizes**

| Asset | Screen | Print |
| --- | --- | --- |
| Full logo | 120 px wide | 30 mm (1.2 in) wide |
| Mark | 24 px | 8 mm (0.3 in) |
| Mark in one color (embroidery, stamps) | n/a | 12 mm (0.5 in) |

Below these sizes, switch from the logo to the mark; below the mark's minimum, use the name in type instead.

**Backgrounds.** Use the light logo on light backgrounds and the dark logo on dark ones; the contrast rules in Color system apply to the logo too. On photos, place the logo only over a calm, evenly toned area, or on a solid Dark Slate or Off-White panel. Never put the full-color logo on orange; use the one-color black logo there.

**Never**

- Recolor, outline, add shadows, gradients, glows or bevels
- Stretch, squash, rotate, skew or crop any part
- Rebuild the wordmark in a font, or change its case or spacing
- Separate the mark from the wordmark and rearrange them (use the mark on its own instead)
- Put the logo inside a sentence, or use the mark as a letter in a word
- Place it on busy photos, patterns or low-contrast colors
- Combine it with a contractor's logo into one lockup (they sit side by side, with clear space, see Customer-facing pages)

![Logo clear space: keep half the height of the mark clear on every side. Below, eight misuses: stretched, recolored, rotated, a drop shadow, a busy background, the light logo on dark, the full-color logo on orange, and the name retyped in a font](images/02-logo-usage.png)

**App icon and favicon.** Both use the orange mark on Dark Slate (`#1C242B`), which is also the browser `theme-color`. The iOS icon has square corners and no transparency (iOS rounds it). The Android adaptive icon has its own foreground and background layers, with the mark inside the round mask's safe zone. All are ready in `assets/brand/icons`; to change them, change `assets/brand/build` and run it, never edit a PNG by hand.

## Color system

Six brand colors, a set of supporting shades, and named roles that decide which color does what. Code uses the roles (`action`, `surface`, `tones.success`...), never the raw hex, so a change is made once in `packages/theme`.

![Brand palette: six core colors with hex, RGB, CMYK and Pantone values, fifteen supporting shades, and a bar showing the intended proportion of each color](images/03-palette.png)

**Brand palette**

| Color | Hex | RGB | CMYK (approx.) | Print match (approx.) | Job |
| --- | --- | --- | --- | --- | --- |
| UT Orange | `#FF8200` | 255 130 0 | 0 49 100 0 | Pantone 151 C | The action color: primary buttons, the one thing to do next, urgent alerts, the logo T |
| Dark Slate | `#1C242B` | 28 36 43 | 35 16 0 83 (print as rich black: 60 40 40 100) | Pantone Black 7 C | Text on light, app chrome, dark surfaces |
| Night Slate | `#121826` | 18 24 38 | 53 37 0 85 | Pantone 5463 C | Dark-mode page background, deepest chrome |
| Off-White | `#F4F6F8` | 244 246 248 | 2 1 0 3 | Paper white | Light page background (easier on the eyes in sun than pure white) |
| Emerald Mint | `#D1FAD1` | 209 250 209 | 16 0 16 2 | Pantone 7485 C | Success backgrounds: Paid, Approved, Completed |
| Deep Purple | `#4C1D95` | 76 29 149 | 49 81 0 42 | Pantone 2685 C | Quiet system states (Draft, In Progress), the logo's SIDE |

CMYK and Pantone values are starting points: always approve a printed proof against the screen colors before a print run.

**Supporting shades** exist only to keep a pairing readable: `orangeText #9A4A00` (orange you can read as text on light backgrounds), `orangeTint #FFE4C2` with `orangeTintText #7A3A00` (alert banners), `mintText #14532D`, `purpleTint #EDE9FE`, slates `#2A333C` / `#3A4550` / `#5B6470` / `#9AA4AF` / `#D5DAE0` / `#E9ECEF`, `white #FFFFFF`, and red for destructive actions: `danger #B42318`, `dangerLight #F87171`, `dangerTint #FEE4E2`. Don't add shades outside `palette.ts`.

**Roles, light and dark**

| Role | Light theme | Dark theme | Used for |
| --- | --- | --- | --- |
| background | Off-White | Night Slate | Page |
| surface | White | Dark Slate | Cards, sheets, table rows |
| surfaceRaised | Slate 100 `#E9ECEF` | Slate 700 `#2A333C` | Inputs, hovered rows |
| border | Slate 200 `#D5DAE0` | Slate 600 `#3A4550` | Dividers, field outlines |
| text / textMuted | Dark Slate / Slate 500 | Off-White / Slate 300 | Body / secondary text |
| link, focus ring | Orange Text `#9A4A00` | UT Orange | Inline links, keyboard focus |
| action / onAction | UT Orange / Dark Slate | UT Orange / Dark Slate | Primary buttons and their labels |
| danger / onDanger | `#B42318` / White | `#F87171` / Dark Slate | Delete, void, discard |
| chrome / onChrome | Dark Slate / Off-White | Night Slate / Off-White | Admin sidebar, phone tab bar, site header (dark in both themes) |
| alert bg / border / text | Orange Tint / UT Orange / `#7A3A00` | Slate 700 / UT Orange / Off-White | Urgent field banners (rain delay, missing 811 markout) |

**Status tones** (badges; which status gets which tone lives in `status.ts`)

| Tone | Meaning | Light (bg / text) | Examples |
| --- | --- | --- | --- |
| success | Done and good for the customer | Emerald Mint / `#14532D` | Approved, Paid, Completed, Delivered |
| pending | Quiet, in-between, the system's turn | Purple Tint / Deep Purple | Draft, Scheduled, In Progress |
| action | Someone needs to act now | UT Orange / Dark Slate | Awaiting Approval, Link texted |
| neutral | Informational or closed | Slate 100 / Slate 600 | Sent, Cancelled, Expired |
| danger | Something failed | Danger Tint / `#B42318` | Failed, Card declined |

![Light and dark themes side by side with cards, status badges, inputs, buttons and an 811 alert, followed by approved and forbidden color pairings with contrast ratios](images/04-themes.png)

**Contrast rules** (WCAG 2.2 AA minimum; ratios below are measured)

| Pairing | Ratio | Verdict |
| --- | --- | --- |
| Dark Slate on Off-White / on White | 14.5 / 15.7 | Body text |
| Slate 500 on White / on Off-White | 6.0 / 5.5 | Muted text |
| Orange Text on White | 6.3 | Links on light |
| Dark Slate on UT Orange | 6.3 | Button labels |
| **White on UT Orange** | **2.5** | **Never** |
| **UT Orange text on White** | **2.5** | **Never**; use Orange Text |
| UT Orange on Night Slate / Dark Slate | 7.1 / 6.3 | Links and accents in dark mode |
| Mint Text on Emerald Mint | 7.9 | Success badge |
| Deep Purple on Purple Tint | 9.2 | Pending badge |
| Danger on Danger Tint / White on Danger | 5.5 / 6.6 | Errors, destructive buttons |

`packages/theme/test/theme.test.ts` checks every role pairing; a new pairing must be added there.

**Using color**

- Orange means *do this*. One orange button per view. Never use orange for decoration, large backgrounds, or errors.
- Red means *this failed or destroys something*. Never use red for "urgent": that's orange.
- Never rely on color alone: badges always carry a word, charts carry labels, errors carry text.
- Proportions in any layout: about 70% neutrals (Off-White, White, Slate), 20% Dark Slate, at most 10% orange, with purple and mint only in small status touches.
- Light theme is the default everywhere. Dark theme follows the device setting in the apps; marketing and print use light, except dark-panel hero sections and vehicle graphics.

## Typography

Apps use the device's own system font so text is sharp, fast and available offline. Marketing and print add one display face for headlines. Body text starts at 17 px because it's read outdoors, often at arm's length.

**Typefaces by medium**

| Medium | Headlines | Body and UI | Numbers |
| --- | --- | --- | --- |
| Admin site, customer site, customer pages, crew app | System sans (`fontFamily.web`: -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial) | Same | Same, with tabular figures |
| Email | Same system stack (email clients can't be trusted with web fonts) | Same | Same |
| Marketing site and ads | Barlow Condensed Bold, uppercase allowed for short headlines | Inter (Regular 400, Semibold 600) | Inter with tabular figures |
| Print, letterhead, signs, vehicles | Barlow Condensed Bold | Inter | Inter |
| Code, ids, ticket numbers | `fontFamily.mono` (ui-monospace, SF Mono, Menlo, Consolas) |  |  |

Barlow Condensed and Inter are free under the SIL Open Font License and available from Google Fonts; self-host them on the marketing site. Barlow Condensed echoes the wordmark's condensed letters, but the wordmark itself is artwork and is never typeset.

**Type scale** (`fontSize` tokens; px on the web, pt/dp in the app)

| Token | Size | Weight | Use |
| --- | --- | --- | --- |
| display | 40 | Bold 700 | Big totals (amount due), marketing hero numbers |
| xxl | 30 | Bold 700 | Page titles on the customer site, KPI values |
| xl | 24 | Bold 700 | Screen and page titles in the apps |
| lg | 20 | Semibold 600 | Section headings, large buttons |
| md | 17 | Regular 400 / Semibold 600 | Body text, inputs, buttons, labels (labels semibold) |
| sm | 15 | Regular 400 | Secondary text, table cells, help text |
| xs | 13 | Medium 500 | Badges, timestamps, captions, table headers (uppercase, letter-spaced 0.04em) |

![Type specimen: the app scale from 40 down to 13 px with usage notes, a Barlow Condensed marketing headline on Dark Slate, and the faces and weights in use](images/05-type.png)

Marketing pages may go larger (48-72 px headlines in Barlow Condensed), print follows the Print section. Nothing a customer or crew member must read goes below 13 px, and nothing they must act on below 15 px.

**Rules**

- Line height 1.45 for body text; 1.15-1.2 for headlines.
- Line length 45-75 characters for reading text; cap long text blocks at about 680 px.
- Sentence case for headings, buttons, menu items and labels ("Send estimate", not "Send Estimate"). Exceptions: proper nouns, the status labels defined in `status.ts`, and short uppercase table headers and badges at xs size.
- Use weight, not color, for emphasis. No underlines except links. No italics for emphasis in UI.
- Money, quantities and times use tabular (fixed-width) figures so columns line up (`font-variant-numeric: tabular-nums`).
- Never letter-space lowercase text. Never justify text; align left (right-align numbers in tables).
- Respect the user's text-size setting in the crew app; layouts must still work at 200%.

## Layout and visual language

Layouts are built from a 4-point spacing scale, rounded cards on a calm background, and one strong accent. Generous space and big targets beat fitting more on screen.

**Spacing** (`spacing` tokens): xxs 2, xs 4, sm 8, md 12, lg 16, xl 24, xxl 32, xxxl 48. Use only these values.

| Where | Value |
| --- | --- |
| Inside a badge | 2 / 8 (vertical / horizontal) |
| Between a label and its field, icon and text | 4-8 |
| Inside cards and between fields | 16 |
| Between cards and sections | 16-24 |
| Screen edge padding on phones | 16 |
| Page padding on desktop, between page sections | 32-48 |

**Grid and widths**

| Surface | Layout |
| --- | --- |
| Crew app | Single column, 16 edge padding, full-width buttons |
| Customer pages (estimate, invoice, plans) | Single column, max 640 px, centered |
| Admin site | Fixed dark sidebar, content max about 1200 px; forms max 820 px; detail pages may use a two-column grid above 1024 px |
| Marketing site | 12-column grid, 1200 px max content, 24 px gutters; full-bleed color bands allowed |
| Email | Single column, 600 px max |

Breakpoints: 0-599 phone, 600-1023 tablet, 1024+ desktop. Design phone first; nothing may scroll sideways at 320 px except a data table inside its own scroll area.

**Corners** (`radius`): sm 6 (badges, small inputs), md 10 (inputs, buttons, list rows), lg 14 (cards, sheets, large buttons), pill 999 (chips, status badges). Photos in cards use md.

**Elevation.** Flat by default: cards are separated by color and a 1 px border, with at most one soft shadow (0 1px 3px, 8% black). Overlays (menus, dialogs) get a single larger shadow. Never stack shadows or use them for decoration.

**Iconography**

- One line icon set, 2 px stroke, rounded caps, on a 24 px grid (Lucide fits our existing look; use it unless a new set is approved).
- Icons support words; they never replace them. Only universally clear icons stand alone (close, back, search), and they still carry an accessible label.
- Icon color follows text color; only status and action icons take a tone.
- Sizes: 16 inline with small text, 20 in buttons and list rows, 24 in navigation.

**Photography and imagery**

- Show real work and real crews: trenches, French drains, finished lawns, downspouts, equipment in use. Natural light, honest dirt, no staged stock smiles.
- Before/after pairs are our strongest image; shoot them from the same spot and angle.
- People in photos wear proper safety gear and work safely; 811 flags and paint marks visible where relevant are a plus.
- Customer job photos (site logs, completion photos) are evidence: show them unfiltered, uncropped except to remove bystanders, with date and location when available.
- Never use photos of a customer's property in marketing without written permission. Blur house numbers, faces and plates.
- Illustrations, when needed, are flat, two or three brand colors, with the same 2 px line weight as icons. No 3D, no gradients.

**Motion.** Quick and functional: 150-200 ms ease-out for state changes; no bouncing, parallax or looping animation. Respect the system's reduce-motion setting by turning motion off.

## Components

Every component exists once per platform: `apps/web/shared/ui` for the websites, `apps/mobile/src/components/ui.tsx` for the crew app. Both read the same tokens, so a button or badge looks the same everywhere. Build new screens from these; add a component there before using it twice.

![Component sheet: button variants and states, form fields with helper, focus and error, status badges from status.ts, a job card, four alert types, and empty and loading states](images/06-components.png)

**Touch and click targets.** At least 52 px tall in the crew app and on customer pages (`touchTarget`: crews wear gloves and have wet hands), at least 44 px everywhere on the web, with at least 8 px between neighboring targets.

**Buttons**

| Variant | Look | When |
| --- | --- | --- |
| Primary | UT Orange fill, Dark Slate label, semibold | The one next step: Send estimate, Approve, Pay $600.00, Clock in. One per view |
| Secondary | Surface fill, 2 px border, text color | Other useful actions: Edit, Add line, Take photo |
| Ghost | No fill, link color | Low-weight actions: Cancel, Remove, Show hidden |
| Danger | Red fill, white label | Deleting or voiding something that can't be undone; always confirm first |
| Large | 72 px tall, lg radius | Crew app's main action per screen; customer Pay and Approve |

Labels are verbs plus the thing ("Send estimate", "Pay $612.50"), never "OK", "Submit" or "Click here". While working, the label changes to the -ing form ("Sending…") and the button disables. Disabled buttons keep their label and say why nearby.

**Form fields**

- Label above the field, always visible (no placeholder-only labels). Placeholders show an example ("60"), never instructions.
- Units in the label: "Trench length (ft)", "Deposit (%)".
- Number fields use the numeric keypad and accept "1,200" and "$1200".
- Errors appear under the field, in danger color, saying how to fix it ("Enter the deposit as a percent from 0 to 100."), and only after the person tried to save.
- Optional fields say "(optional)"; required ones don't get asterisks.
- Switches: the whole row is the tap target; checkboxes for consent and lists of choices; chips (pill radio buttons) for 2-9 short choices.

**Badges.** Pill shape, xs text, tone background with its paired text color, label from `status.ts`. A badge always has a word; never a dot alone.

**Cards.** Surface color, 1 px border, lg radius, 16-20 padding. One topic per card, title first.

**Tables** (web only). Header row xs uppercase muted; rows 44 px minimum; numbers and money right-aligned in tabular figures; the most important column first and linked. Below 600 px wide, tables scroll inside their card or become stacked cards.

**Alerts and banners**

| Kind | Look | Example |
| --- | --- | --- |
| Field alert | Orange tint, orange left border | "811 markout check required" |
| Error | Danger tint, with a title and how to fix | "Couldn't save: Enter the minimum as a dollar amount." |
| Offline / sync | Dark banner at top (red if something was refused) | "No signal. Saved on the phone; it goes out when you're back." |
| Success | Mint, short, often inline instead of a banner | "Paid. Thank you!" |

**States every screen must design**

| State | Rule |
| --- | --- |
| Loading | Spinner plus "Loading…"; keep showing saved data if there is any |
| Empty | One sentence on what will appear here and the action that adds it ("No estimates yet. New estimate") |
| Error | What went wrong in plain words, plus Try again |
| Offline | Show saved data with when it was saved; queue actions instead of failing |
| Permission | "Your role can't see this." Never a blank screen |
| Success | Confirm what happened and what happens next ("Texted to Jane with a link to pay.") |

## Web apps

The admin site is the office: dense enough to manage a business, still readable on a laptop in a truck. The customer site is a homeowner's first impression of the contractor: simple, trustworthy, one action per page.

![Real admin screens: the dashboard and the weekly schedule board, with notes on chrome, the single orange action, badges and capacity bars](images/07-admin-web.png)

**Admin site (staff)**

| Element | Rule |
| --- | --- |
| Chrome | Dark Slate sidebar with the dark logo at top, nav items in Off-White, the current item on a lighter slate with an orange left bar; the signed-in person and company at the bottom |
| Navigation | Dashboard, Leads, Jobs, Schedule, Time, Estimates, Price book, Customers, Settings, in that order. Items a role can't use are hidden, not disabled |
| Page anatomy | Back link ("← Jobs"), page title, actions on the right (one primary), then sections in order of how often they're used |
| Sections | `h2` title, optional action on the right, content in cards or a table |
| Data density | Tables for lists of more than about 5 items; cards for single records; KPI tiles for numbers at a glance (label, big value, one line of context) |
| Money and margins | Cost, markup, margin and profit appear only for people with `pricing:costs` (see #117); without it, show prices only, never "hidden" placeholders in their place |
| Confirmations | Use the browser confirm only for destructive actions, worded as the consequence: "Delete Jane Homeowner? This also deletes 2 jobs… It can't be undone." |
| Support access | When staff from TruckSide view a company, a persistent banner says so; personal and money details show "Hidden" until revealed, and each reveal is logged |
| Dark mode | Follows the system setting; both themes must pass contrast |

**Customer site (homeowners and the public)**

| Element | Rule |
| --- | --- |
| Header | The contractor's name and logo (if supplied), phone number as a tap-to-call link |
| Pages | Public bid request form, estimate, invoice, change order, pre-pay plan, card setup, site log; each a single column, max 640 px |
| Actions | One primary action per page (Approve, Pay, Save card), the amount in the button label |
| Trust | Show who the work is from, what it covers, the exact total, and what happens after the tap |
| Footer | Contractor contact details; "Powered by TruckSide" in xs muted text, linked to the marketing site |
| No JavaScript needed | Customer pages are server-rendered and must work with scripts off and on any phone browser from the last five years |

**Responsive rules**

- Admin sidebar collapses to a top bar below 900 px; pages stack to one column below 1024 px.
- Forms keep labels above fields at every width; inline label/field pairs only in settings tables above 1024 px.
- Tap targets grow to 52 px on touch screens.

**URLs and titles.** Page titles read "Page · Company · TruckSide" in the admin and "Your estimate from Company" on customer pages. Customer page URLs never show internal ids, only the link token.

## Mobile crew app

The crew app is used standing in a yard, one hand free, gloves on, in bright sun or rain, often with no signal. Every screen is judged against that, not against a desk.

![Real crew app screens: Today, a job in progress, the takeoff form with material tiles, and the saved-offline confirmation](images/08-crew-app.png)

**Field ergonomics**

- Every tap target at least 52 px tall; the main action per screen is a 72 px button, full width, near the bottom where a thumb reaches.
- One-handed: primary actions in the bottom half; nothing important only reachable in the top corners.
- Numbers entered with the numeric keypad, in large fields (64 px, 24 px bold text) for the figures that matter, like trench length.
- Choices as big chips or presets ("French drain", "Catch basin line") rather than dropdowns or typing.
- Light theme by default for sunlight; dark theme follows the phone setting.
- Results update as you type (the takeoff summary); never a separate "Calculate" step when the phone can work it out.

**Screen anatomy.** Header with the screen name and back arrow; a card with what this is (job title, address); the work cards; the main action. Tabs at the bottom: Today, Clock, Estimates, Account.

**Working with no signal (never lose work)**

| Situation | What the app shows |
| --- | --- |
| Showing saved data | A dark banner: "No signal. Showing what was saved at 7:42 AM." |
| An action taken offline | It takes effect on screen at once, with a "Not sent yet" badge |
| Something waiting to send | Banner count ("3 waiting to send"), tap for the Waiting to Send list |
| Sent | The badge disappears; no celebration needed |
| Refused by the server | Red banner; the item stays with the reason, Try again and Discard |
| Draft in progress | Saved as typed; "Picked up where you left off" when reopened |

Words for this are always "saved on the phone" and "sent" or "waiting to send"; never "sync", "queue", "cache" or "offline mode".

**Photos**

- Big "Take photo" button; photos show as large thumbnails with a remove (×) on each.
- Site log and completion photos are evidence: capture time and location automatically, and say so ("Photos record when and where they were taken").
- Explain why photos matter in one line ("Customers pay faster when they can see the work.") rather than forcing them.

**Crew-facing language.** Short, direct verbs on buttons ("Clock in here", "Start job", "Complete today's visit"); no money terms the crew can't see (no cost or margin); never blame ("Couldn't send. It'll try again when you have signal.").

## Voice and writing

We write like a good crew lead talks: short, specific, friendly, and never wasting anyone's time. Say what happened, what it means, and what to do next, in everyday words.

**Tone by audience**

| Audience | Tone | Example |
| --- | --- | --- |
| Owner (admin) | Direct, numbers first | "5 of 12 stops came in under your $60/h target. Weekly lawn care is the worst: $40/h." |
| Crew (app) | Commands, minimal words | "Clock in here." "Saved on the phone." |
| Homeowner | Warm, plain, reassuring, in the contractor's voice | "Hi Jane, Acme Drainage finished your French drain. See the photos and pay the $600.00 balance here:" |
| Prospect (marketing) | Confident, concrete, benefit first | "Bid it before you leave the driveway." |

**Rules for every word we ship**

- Lead with the point. First sentence = the answer or the action.
- Short: sentences under 20 words, paragraphs of 1-3 sentences, one idea each.
- Active voice and "you": "You'll get a text when it's paid", not "A notification will be sent".
- Specific beats general: amounts, dates, names ("$612.50 due Oct 14", not "your balance").
- Plain words: use, buy, send, about, help (not utilize, purchase, transmit, approximately, facilitate).
- No blame, no drama: "Couldn't reach TruckSide", not "You are offline!" or "Error!". No exclamation marks except "Thank you!".
- No jargon or internal terms in anything a customer or crew member sees: no "sync", "tenant", "payload", "webhook", "status code", "null".
- Contractions are good (you'll, it's, can't).
- No emoji in product UI, texts or email. Marketing social posts may use at most one.
- Humor sparingly, never at the customer's expense, never in errors or money.

**Examples: before and after**

| Where | Don't | Do |
| --- | --- | --- |
| Crew app, no signal | Network error: request failed (status 0). Retry? | No signal. Saved on the phone; it goes out when you're back. |
| Admin, empty list | No data found. | No estimates yet. New estimates show up here once you send one. |
| Form error | Invalid input in field depositValue. | Enter the deposit as a percent from 0 to 100. |
| Button | Submit | Send estimate |
| Success | Operation completed successfully! | Texted to Jane with a link to pay $600.00. |
| Customer text | Your invoice #INV-2291 is now available. Please remit payment at your earliest convenience. | Hi Jane, Acme Drainage finished your French drain. See the photos and pay the $600.00 balance here: {link} |
| Owner report | Profitability metrics indicate suboptimal performance on certain recurring engagements. | 3 weekly stops earned under your $60/h target. Weekly lawn care: $40/h, raise it to $90 a visit. |
| Confirmation | Are you sure? | Delete Jane Homeowner? This also deletes 2 jobs and their estimates. It can't be undone. |
| Marketing headline | Revolutionizing field service workflows with cutting-edge estimating | Bid a French drain before you leave the driveway. |

**Grammar and mechanics**

- Sentence case for headings, buttons and labels (see Typography for the exceptions).
- Serial comma ("photos, the bill, and a link").
- Use "--" sparingly in UI text; prefer a period or colon. In marketing, an en dash for ranges (8–10 AM) is fine.
- Numerals for all numbers in UI and messages ("3 stops", "1 roll"); spell out only at the start of a sentence in long-form marketing copy.
- "OK", not "Ok" or "okay", and only when quoting a button that can't be renamed.

**Numbers, money, dates and units**

| Thing | Format | Examples |
| --- | --- | --- |
| Money in the product, texts, email, invoices | Dollar sign, thousands comma, always cents | $1,200.00 · $36.40 · $0.00 |
| Money in marketing headlines | Whole dollars allowed | "Plans from $49/month" |
| Rates | Slash, no spaces | $60/h · $2.00/ft · $45/ton |
| Percentages | Numeral, no space | 10% · 50% deposit |
| Dates in UI and texts | Short: weekday optional | Oct 8 · Tue, Oct 8 · Oct 8, 2026 (when not this year) |
| Dates in documents and email | Long | October 8, 2026 |
| Relative dates | Today, Tomorrow, Yesterday; never "in 2 days" for a scheduled visit | Tomorrow at 8:00 AM |
| Times | 12-hour, uppercase AM/PM, no :00 dropped in UI | 7:42 AM · 8:00 AM |
| Time ranges | En dash, shared AM/PM once | 8–10 AM |
| Durations | h and min | 1.5 h · 45 min · 7 h 20 min |
| Lengths | ft and in, with a space | 60 ft · 18 in (labels: "Depth (in)") |
| Materials | Linear feet LF, tons, rolls, cu yd | 110 LF · 3.5 tons · 1 roll (4x300) · 2.8 cu yd |
| Phone numbers | (555) 555-0101 on screen and print; +15555550101 only in data |  |
| Addresses | As the customer wrote it, street first | 412 Laurel Ave, Knoxville |

Round materials **up** to what you'd order, money **to the cent**, never in between steps.

**Terminology** (use the left column; never the right in the product)

| Say | Not | Meaning |
| --- | --- | --- |
| estimate | quote, proposal, bid (in UI) | The priced offer the customer approves. "Bid" is fine in marketing and the brand name |
| job | project, work order, ticket | One piece of work for a customer |
| stop | appointment, call | A job on a crew's route for a day |
| visit | service call | One day's work on a weekly stop |
| weekly stop | recurring job, subscription | A job done every week |
| customer | client, homeowner (in UI), user | The contractor's customer |
| crew | team, techs | The people doing the work |
| change order | add-on, upcharge | Extra work added after approval, approved by the customer |
| deposit / balance | down payment, remainder | Paid before / after the work |
| invoice | bill (in UI) | What's owed when work is done. "Your bill" is fine in customer texts |
| pre-pay plan | package, subscription | A season of visits paid up front |
| card on file | saved payment method | A customer's card saved for automatic billing |
| site log | inspection, pre-check | Photos of the property before work |
| 811 markout | utility locate (in crew UI) | Utility lines marked before digging |
| price book | catalog (in UI) | Saved items and templates |
| minimum charge | trip fee, minimum | The company's floor price for small jobs |
| saved on the phone / waiting to send | offline, queued, cached, syncing | Work not sent yet |

## SMS

Texts are how homeowners hear from the contractor most, so every one must be instantly recognizable, short, and honest about money. A text goes out in the contractor's name, says one thing, and ends with one link.

**Anatomy of a customer text**

1. Greeting with the first name: "Hi Jane," (no name on file: "Hi there,").
2. Who's texting, in the first 40 characters: the company's name exactly as set in Settings.
3. One fact, with the amount or date in it.
4. What to do, then the link, last, on its own (never mid-sentence, never shortened with a third-party shortener: carriers filter those).
5. Opt-out line on the first text to a number, and on marketing texts: "Reply STOP to opt out."

![An SMS thread from Acme Drainage to Jane using the templates (estimate, site log, change order, job complete), with what to notice and a bad example](images/09-sms.png)

**Length and characters.** Aim for one segment: 160 characters with plain characters. A single curly quote, em dash or emoji switches the whole text to a 70-character segment, so use straight quotes ' " and plain hyphens in templates. Links count; our link paths are short on purpose.

**Compliance (non-negotiable)**

- Only text customers who gave a phone number for this job; never buy or import lists.
- STOP, STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT, OPTOUT or REVOKE opts the customer out immediately; START or UNSTOP opts back in. The app already blocks texts to opted-out customers; staff can't override it.
- Automated texts send only 8 AM to 9 PM in the customer's local time; anything due outside that waits.
- Never put card numbers, full addresses with gate codes, or other sensitive details in a text.
- Marketing texts need separate written consent and must say they're marketing; transactional texts (estimates, invoices, schedule changes) don't promote anything.

**Customer text templates** (variables in braces; `{link}` always last)

| Trigger | Text |
| --- | --- |
| Estimate sent | Hi {first}, {company} here. Your estimate for {site} is ready: {total}. Review and approve it here: {link} |
| Follow-up 1 | Hi {first}, this is {company} following up on your estimate for {site} ({total}). You can review and approve it here: {link} |
| Follow-up 2 (last) | Hi {first}, checking in one last time on your {company} estimate for {site} ({total}). It's ready whenever you are: {link} |
| Deposit received | {company}: Deposit received! Your job is confirmed. |
| Change order to approve | Hi {first}, {company} here. We found {reason} at {site}. Approve the {amount} change here: {link} |
| Rain reschedule | Hi {first}, {company} here. Due to rain, your service on {old date} has moved to {new date}. Reply with any questions. |
| Site log copy | Hi {first}, {company} here. Before we started, we photographed your property as we found it: {link} |
| Job complete, balance due | Hi {first}, {company} finished your {job}. See the photos and pay the {balance} balance here: {link} |
| Job complete, nothing due | Hi {first}, {company} finished your {job}. Nothing left to pay. Thank you! See the photos here: {link} |
| Payment received | {company}: Payment of {amount} received. You're all paid up. Thank you! |
| Save a card | Hi {first}, {company} can bill your card automatically after each visit. Save a card here (secure, through Stripe): {link} |
| Visit charged | {company}: Today's visit is done. We charged {amount} to your {brand} ending {last4}. Thank you! |
| Visit, link to pay | Hi {first}, {company} finished today's visit. See the photos and pay the {amount} balance here: {link} |
| Visit, card declined | Hi {first}, {company} finished today's visit, but your card on file was declined. Pay the {amount} balance here: {link} |
| Pre-pay plan offer | Hi {first}, {company} can lock in your {plan}: {visits} visits for {total} (save {pct}%), paid up front. Details: {link} |
| Pre-pay plan paid | {company}: Payment of {total} received. Your pre-pay plan is active and your visits are covered. Thank you! |

**Owner alerts** (texts to the company's notification phone; these may be terse)

| Trigger | Text |
| --- | --- |
| New bid request | New bid request: {name}, {address}. {phone} |
| Deposit / payment collected | Deposit of {amount} collected for {site}! · Final payment of {amount} collected for {site}! |
| Card declined | Card declined for {customer}'s visit ({amount}): {reason}. They were texted a link to pay. |
| Pre-pay plan used up | {customer}'s pre-pay plan "{plan}" is used up. Later visits bill normally. |

**Staff-written texts** (from the Conversation panel) follow the same voice. Staff should sign off with their first name when the reply is personal ("— Olivia" is the one place an em dash is fine: it costs one segment, so keep the rest short).

## Email

Email carries what a text can't: the full estimate, the site-log photos, receipts and account notices. Every email is a single 600 px column that reads well with images off, on a phone, in dark mode.

**Two kinds of sender**

| Kind | From name | Reply-to | Branding |
| --- | --- | --- | --- |
| Customer email (estimates, invoices, site logs, receipts) | The contractor: "Acme Drainage" | The contractor's email | Contractor's logo or name in the header; "Powered by TruckSide" in the footer |
| TruckSide email to account owners (welcome, invites, billing, product news) | "TruckSide" | support@ address (a real inbox) | TruckSide light logo in the header |

Never send from "noreply". Customers reply to emails, and those replies must reach a person.

**Layout**

| Part | Rule |
| --- | --- |
| Preheader | Hidden first line (40-90 characters) that completes the subject: "Total $1,200.00 · approve in one tap" |
| Header | Logo on White, 32-40 px tall, left-aligned; no navigation menus |
| Headline | 24 px bold, the point of the email ("Your estimate is ready") |
| Body | 16-17 px Dark Slate on White, 1.5 line height, short paragraphs |
| Key facts | A simple two-column table (label / value) for amounts and dates, totals bold |
| Button | One bulletproof (HTML, not image) button: UT Orange, Dark Slate label, 48 px tall, the action plus amount ("Review and approve", "Pay $600.00"). Repeat the link as plain text below for clients that strip buttons |
| Photos | Max 3 inline at 560 px wide with alt text; the rest behind "See all photos" |
| Footer | Contractor name, phone, address; why they got this email; "Powered by TruckSide" (customer emails) or the unsubscribe link and mailing address (TruckSide marketing) |

![An estimate email on the 600 px layout: subject, preheader, contractor logo, headline, key facts table, orange button with plain link, and footer, with a numbered anatomy](images/10-email.png)

Use the system font stack, inline styles, tables for layout, and no background images. Every HTML email has a plain-text part with the same words and links.

**Subject lines.** Specific, under 50 characters, the company name first for customer email, no ALL CAPS, no "!!!", no emoji.

| Email | Subject | Headline |
| --- | --- | --- |
| Estimate | Acme Drainage: your estimate for 412 Laurel Ave | Your estimate is ready |
| Estimate follow-up | Acme Drainage: still interested in your French drain? | Your estimate is still open |
| Change order | Acme Drainage: approve a $175.00 change | We found something on site |
| Site log (before work) | Acme Drainage: photos of your property before we start | Your property, as we found it |
| Job complete | Acme Drainage: your French drain is done | All done. Here's your bill |
| Receipt | Acme Drainage: receipt for $600.00 | Thanks, you're paid up |
| Pre-pay plan | Acme Drainage: lock in your 2027 season | 26 visits, 10% off |
| Team invite (TruckSide) | Olivia invited you to Acme Drainage on TruckSide | Join your team on TruckSide |
| Account notices (TruckSide) | TruckSide: {what changed} | {what changed, in a sentence} |

**Deliverability.** Send from a domain with SPF, DKIM and DMARC set up; keep image-to-text ratio low; one link per action; no URL shorteners; never attach large files (link to the page instead).

## Customer-facing pages

The pages behind every texted link are where homeowners approve and pay, so they get the most care: the contractor's name at the top, the exact amount, one big action, and no surprises.

![Real customer pages at phone width: job complete with balance due, an accepted estimate with the pay-deposit button, and the deposit-received confirmation](images/11-customer-pages.png)

**Shared rules**

- Single column, max 640 px, Off-White page with White cards (lg radius), 17 px body text.
- Top card: company name (and logo, sitting beside — never merged with — any TruckSide mark), page title, job and address, date.
- The amount the customer acts on is the biggest text on the page (40 px bold) with a muted line saying what it is ("left to pay").
- One primary button, 72 px tall, full width, with the amount: "Pay $600.00", "Approve $1,545.80".
- Itemized lines show description and price only (never cost or markup); deposits paid show as a green credit line; the total row is bold with a 2 px rule above it.
- After an action, a banner at the top confirms it and says what's next ("Thanks! Your payment is being confirmed. This page will show it as paid in a minute.").
- A bad or replaced link gets a calm page: "This link is not valid. It may have been replaced by a newer one. Please ask your contractor to send it again."
- Pages work without JavaScript, are marked noindex, and never show internal ids.
- Footer: contractor phone and email; "Powered by TruckSide" in xs muted text.

**Page by page**

| Page | Title | Must show | Primary action |
| --- | --- | --- | --- |
| Estimate | "Your estimate from {company}" | Scope included and not included, line items, tax, total, deposit due, valid-until date, payment terms | Approve (typed name + checkbox); then Pay deposit |
| Change order | "Approve a change" | The photo, what was found, the added amount, the new job total | Approve / Decline |
| Invoice (job complete) | "Your job is complete" | Completion photos, the bill, deposit credit, balance | Pay {balance}; optional Sign off |
| Pre-pay plan | {plan name} | Visits, dates, regular price, discount, total; after paying, visits left | Pay {total}, with an optional "save this card" checkbox |
| Save a card | "Save a card for automatic billing" | What will be charged and when, that the number is entered on Stripe's page, how to stop | Continue to secure card form (after a consent checkbox) |
| Site log | "Your property, as we found it" | Dated, located photos, the 811 ticket | None (read only) |
| Bid request form | "Request a bid from {company}" | Name, phone, address, details; what happens next | Send request |

**Consent wording.** Checkbox labels say exactly what the customer agrees to, in their words: "I authorize Acme Drainage to charge this card for completed visits." Sign-off: "The work is complete and looks good." Never pre-tick consent boxes.

**Payments.** Card entry always happens on the payment processor's hosted page; we say so ("secure, through Stripe"). Show card brand and last 4 only ("Visa ending 4242"). Never show a fee that wasn't on the estimate.

## Marketing site and materials

Marketing sells TruckSide to contractors with proof, not adjectives: real jobs, real numbers, and the product on a real phone in a real yard. It uses the same palette and components as the product, plus Barlow Condensed headlines.

**Messaging hierarchy**

| Level | Message |
| --- | --- |
| Promise | Bid it before you leave the driveway, and get paid the day you finish. |
| Pillars | 1. Estimates in minutes, from trench measurements to a texted link. 2. Get paid faster: deposits, text-to-pay, cards on file, pre-pay plans. 3. Run the crew from a phone that works with no signal. 4. Know which jobs make money. |
| Proof | Specific numbers ("Bid a 60 ft French drain in under 3 minutes"), customer quotes with name, company and town, screenshots of the real product |

**Site structure.** Home · Features (Estimates, Payments, Scheduling and crews, Crew app, Reports) · Pricing · Customers · Resources · Log in · Start free (primary, orange). Footer: product links, company, support, privacy, terms, SMS terms.

**Page patterns**

| Pattern | Rule |
| --- | --- |
| Hero | Dark Slate or Off-White band; headline (Barlow Condensed, 48-72 px, at most 8 words); one-sentence subhead; one orange button ("Start free") and one secondary link; a real product screenshot on a phone in the field |
| Feature block | Headline as the benefit, two sentences, one screenshot; alternate left/right |
| Proof band | Three numbers or one customer quote with photo, name, company, town |
| Pricing | Plans as cards, the recommended one outlined in orange; every fee listed; monthly price in whole dollars |
| Final call to action | Repeat the hero button on a Dark Slate band |

![Marketing examples: the website hero on Dark Slate with a real product screen, an 18 x 24 in contractor yard sign, a contractor vehicle door, and TruckSide's own truck panel](images/12-marketing.png)

Screenshots are real product screens with realistic sample data (plausible names, Knoxville-style addresses, real-looking amounts), never lorem ipsum, and never a real customer's data.

**Social media**

- Profile image: the mark on Dark Slate. Cover images: Dark Slate with the light text, or a field photo with a Dark Slate panel.
- Post types: before/after jobs, 30-60 second product clips filmed on a phone outdoors, contractor tips (811, drainage), customer stories.
- Captions follow the voice rules; at most one emoji and three hashtags; always alt text on images.

**Ads.** One message, one image, one call to action. Headline from the pillars, the logo bottom-left at its minimum clear space, orange button. No fake UI elements or misleading claims; every number must be one we can show.

**Field and vehicle graphics** (contractor marketing that TruckSide supplies as templates)

| Item | Spec |
| --- | --- |
| Yard sign | 18 x 24 in, corrugated plastic, double-sided. Dark Slate background, contractor name large in Barlow Condensed, phone number largest of all, "Drainage · Grading · French drains" line, small orange accent bar. Readable at 50 ft: phone number at least 3 in tall |
| Vehicle door / tailgate | Contractor name and phone number only, reversed out of Dark Slate or on white paint in Dark Slate; orange accent stripe; no more than 7 words in total |
| TruckSide-branded truck wrap (our own) | Dark logo on Dark Slate, orange stripe, website; nothing else |
| Apparel | One-color white logo on Dark Slate or charcoal shirts, left chest 3.5 in wide; orange high-visibility vests may carry the black one-color logo on the back, 10 in wide |
| Hats | Mark only, embroidered, 2 in tall, white or orange thread on Dark Slate |

**Trade shows and slides.** 16:9 slides, Dark Slate title slides with the dark logo, Off-White content slides, one idea per slide, at least 28 pt text, real screenshots.

## Print and stationery

Printed pieces use the light logo on white, Dark Slate text, one orange accent, and generous margins. US Letter (8.5 x 11 in) is the default page; everything is set in Inter with Barlow Condensed headlines. Approve a printed proof for color before any run.

**General print specs**

| Item | Spec |
| --- | --- |
| Color | CMYK for offset/digital (values in Color system); Pantone 151 C for orange on spot-color jobs; rich black 60 40 40 100 for large dark areas, 100% K for small text |
| Resolution | Vector logo always; photos at 300 dpi at final size |
| Bleed / safe area | 0.125 in bleed, 0.25 in safe area inside the trim |
| Paper | Letterhead 24 lb (90 gsm) bright white, uncoated; cards 16 pt (350 gsm) matte |
| Body text | Inter 10-11 pt, 14 pt leading, Dark Slate |
| Minimum text | 7 pt (fine print only) |

**Letterhead (US Letter, portrait)**

| Zone | Content | Position |
| --- | --- | --- |
| Margins |  | 0.75 in left and right, 0.6 in top, 0.75 in bottom |
| Header | Light logo, 1.6 in wide | Top left, at the top margin |
| Header right | Address, phone, email, website in Inter 8 pt Slate 500, right-aligned, 3 lines | Top right, aligned to the logo's top |
| Accent | A 4 pt UT Orange rule, full width between the margins | 0.25 in below the header |
| Letter body | Date, recipient block, salutation, body (Inter 10.5 pt), signature | Starts 1.75 in from the top edge |
| Footer | Company name and license/insurance number in Inter 7.5 pt Slate 500, centered | 0.5 in from the bottom edge |
| Continuation pages | Mark only (0.4 in) top left, page number top right; no address block |  |

![Print to scale: TruckSide letterhead with a sample letter, business card front and back, and a contractor's printed invoice](images/13-print.png)

For contractors, the same layout carries the contractor's logo and details; TruckSide's credit never appears on a contractor's letterhead.

**Business cards (3.5 x 2 in)**

- Front: Dark Slate background, dark logo centered at 1.8 in wide, nothing else.
- Back: White; name in Barlow Condensed Bold 14 pt, title in Inter 8 pt Slate 500, then phone, email and website in Inter 8 pt; a 2 pt orange rule above the contact lines.

**Envelopes.** #10 (4.125 x 9.5 in): light logo 1.25 in wide top left with the return address in Inter 8 pt beneath; no orange except the mark in the logo. Window envelopes must line up with the letterhead's recipient block (top of block 2.0 in from the top edge, 0.875 in from the left).

**Printed estimates and invoices (PDF)**

| Part | Rule |
| --- | --- |
| Header | Contractor logo and details (as the letterhead); document title ("Estimate", "Invoice") in Barlow Condensed 24 pt; number, date and valid-until / due date at right |
| Bill to / job site | Two side-by-side blocks |
| Line items | Table: description, quantity with unit, price; right-aligned tabular figures; light row rules |
| Totals | Subtotal, tax, total (bold, 2 pt rule above), deposit paid, balance due (largest figure, bold) |
| Terms | Payment terms, what's included and not included, change order notice, in 8.5 pt |
| Pay | QR code to the payment page (at least 0.8 in) with "Scan to pay" and the short link written out |
| Footer | Page x of y; license number; "Powered by TruckSide" 7 pt |

Never print costs, markups or margins on any customer document.

**Other print.** Door hangers (4.25 x 11 in) and postcards (6 x 9 in) follow the ad rules: one message, a before/after photo, the phone number largest, one call to action. Stickers and decals use the one-color logos only.

## Accessibility and inclusivity

Everything meets WCAG 2.2 AA, and the field-facing surfaces go further, because sunlight, gloves and a cracked screen are accessibility problems too.

| Area | Requirement |
| --- | --- |
| Contrast | Text 4.5:1 minimum (3:1 for 24 px+ or 19 px bold+); UI parts and focus rings 3:1. Use only the pairings in Color system |
| Color alone | Never the only signal: badges carry words, errors carry text, charts carry labels |
| Text size | 17 px body; respect the device text-size setting up to 200% without clipping or overlap |
| Targets | 52 px in the crew app and customer pages, 44 px on the web, 8 px apart |
| Keyboard | Every web action reachable by keyboard in a logical order, with a visible orange focus ring; no keyboard traps |
| Screen readers | Real buttons and links; every input has a label; icons-only controls have an accessible name; status changes ("Saved on the phone", live totals) are announced politely |
| Images | Meaningful alt text ("Completed French drain along the back fence"); decorative images empty alt; logo alt is "TruckSide" or the company name |
| Motion | 200 ms or less, nothing flashing more than 3 times a second, off when reduce-motion is on |
| Forms | Errors say how to fix them, next to the field, and are announced; don't clear what someone typed when an error appears |
| Time | Nothing times out while someone is filling it in; customer links last days, not minutes |
| Language | Plain English at about a 6th-8th grade reading level for customer text; define unavoidable terms ("811 markout: the utility lines marked before digging") |
| Documents | PDFs tagged, with real text (not images of text) and a logical reading order |

**Inclusive language.** Use "they" when a person's pronouns aren't known. Write "crew member", "owner", "customer", never gendered job titles ("workman", "foreman" in UI). Photos show the real range of people who do this work. Don't assume a customer owns their home ("your property", not "your home", in templates), or that every customer has a card, an email or a smartphone: every texted link must also work in a basic phone browser, and staff can always record a check or cash payment.

**Spanish.** Many crews and customers prefer Spanish. Until translations ship, keep sentences short and literal so they translate cleanly, avoid idioms, and never build sentences from fragments (whole-sentence templates only).

## Charts and data display

Reports exist so an owner can decide something (raise a price, chase a payment, reassign a crew). Show the number that matters first, then the chart that explains it, with every value labeled in words and units.

**Numbers at a glance (KPI tiles).** Label (xs muted), value (30 px bold, tabular), one line of context ("Target $60.00/h", "5 of 12 stops"). Never more than 4 tiles in a row; never a tile without context.

**Choosing the display**

| Question | Use |
| --- | --- |
| One number now | KPI tile |
| A few values to look up or compare exactly | Table |
| One measure over time (revenue by week, hours by day) | Line chart, or columns for counts per period |
| One measure across items (revenue per hour by job) | Horizontal bars, sorted, with the target as a reference line |
| Parts of a whole (where the money went) | Stacked bar; never a pie with more than 3 slices |
| Against a target | Bars or dots with a labeled target line; under-target values in danger red, the rest in Dark Slate |

**Chart colors**

| Series | Color |
| --- | --- |
| Primary / single series | Dark Slate `#1C242B` (Off-White in dark mode) |
| Highlight, the thing to act on | UT Orange `#FF8200` |
| Second series | Deep Purple `#4C1D95` |
| Third series and context | Slate 300 `#9AA4AF` |
| Below target / bad | Danger `#B42318` |
| Good / above target | Mint Text `#14532D` (text and marks), Emerald Mint for fills |

![Example owner report: four KPI tiles and a sorted horizontal bar chart of revenue per crew hour by job type against a labeled $60/h target line, under-target bars in danger red](images/14-chart.png)

Use at most 4 colors in one chart; beyond that, label lines directly or split the chart. Gridlines in Slate 200, thin; no 3D, shadows, gradients or dual axes.

**Formatting**

- Money axes and labels in dollars (`$0`, `$1.2k` on axes; full `$1,234.56` in tooltips and tables).
- Percentages to one decimal in reports (16.7%), whole numbers in headlines (17%).
- Dates on axes short ("Oct 6"); weeks labeled by their Monday.
- Every chart has a title that states the finding ("Weekly lawn care earns $40/h, under the $60 target"), labeled axes with units, and a text alternative (the data table or a summary sentence) for screen readers.
- Empty charts say why and what fills them, never an empty frame.

**Who sees what.** Costs, margins and profit appear only for people with `pricing:costs`; revenue reports need `analytics:read`. A chart a role can't see is left out, not shown blank.

## Governance

The tokens package and this guide change together, through a pull request, with a screenshot of every surface the change touches. Nobody ships a one-off color, size or term.

**Changing the system**

1. Propose it with the problem it solves and where it shows up (apps, pages, messages, print).
2. Change `packages/theme` (and its contrast test) and this guide in the same pull request.
3. Show before/after screenshots of the admin site, customer pages and crew app, in light and dark.
4. Update templates in code (texts, emails) to match any wording change in the same release.
5. Note it in the changelog at the end of this guide.

**Review checklists**

| Surface | Check before shipping |
| --- | --- |
| Any screen | One orange primary action; tokens only (no raw hex or px); all six states designed (loading, empty, error, offline, permission, success); passes contrast in light and dark; works at 320 px |
| Crew app | Targets 52 px+; main action in thumb reach; works with no signal and says "saved on the phone"; no cost or margin figures |
| Customer page | Company name first; amount in the button; works without JavaScript; noindex; no internal ids; "Powered by TruckSide" small |
| Text message | Company named in the first 40 characters; one fact with amount/date; link last; under 160 plain characters; opt-out handled; sent 8 AM-9 PM |
| Email | Real reply-to; subject under 50 characters, company first; preheader; one button plus plain link; plain-text part; footer reason |
| Marketing | Real screenshots with sample data; every number provable; logo clear space; alt text |
| Print | Vector logo; CMYK/Pantone values; bleed and safe area; printed proof approved |

**Where today's product doesn't match yet** (fix as each area is next touched)

| Area | Today | This guide |
| --- | --- | --- |
| Crew app buttons | Title Case ("Complete Job", "Take Photo") | Sentence case ("Complete job") |
| Job-complete text | Uses " -- " before "nothing left to pay" | Period, link last (template in SMS) |
| Rain text | Ends "Reply to this text with any questions!" | No exclamation mark |
| Follow-up text 2 | "It is ready whenever you are" | Contraction: "It's ready" |
| Estimate texts | No opt-out line on the first text to a number | "Reply STOP to opt out." on first contact |
| Quiet hours | Not enforced: automated texts send whenever they're due | 8 AM-9 PM customer local time |
| Customer emails | Built per feature, without a shared layout | One shared 600 px email layout and footer |
| Marketing fonts | Not installed anywhere | Barlow Condensed and Inter, self-hosted on the marketing site |
| Visit receipt text | Prefixes "{company}: " | Matches the visit templates in SMS |

**Owners.** Product design owns visuals and components; the product lead owns voice and templates; whoever runs marketing owns the marketing and print sections. Any of them can approve changes in their area; changes to colors or the logo need two of them.

**Changelog**

| Date | Change |
| --- | --- |
| Oct 7, 2026 | First edition, covering apps, customer pages, SMS, email, marketing and print |
