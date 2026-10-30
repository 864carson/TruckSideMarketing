# TruckSide product brief

What the marketing site is selling, in facts that can be shown in the product. Voice, audiences, messaging hierarchy and page patterns are in `../style-guide/README.md` (sections "Brand foundations", "Voice and writing" and "Marketing site and materials"). This brief doesn't repeat them; it adds the facts.

## One line

TruckSide helps drainage and landscaping contractors bid faster, get paid sooner, and run their crews from a phone that works in a muddy backyard with no signal.

**Promise:** Bid it before you leave the driveway, and get paid the day you finish.

## Who buys it

Owner-operators of 1-10 person drainage and landscaping companies (French drains, yard drainage, grading, downspouts, recurring lawn/maintenance stops), usually in the US. They often bid, dig and do the books themselves, and many crews speak Spanish. Today they use paper, texts, Jobber, Yardbook, QuickBooks, GorillaDesk or spreadsheets.

## What it is

Three apps plus pages the homeowner sees:

| Piece | Who uses it | What it does |
|---|---|---|
| Crew app (iPhone and Android, "TruckSide") | Owner and crew in the field | Today's route, job timer, clock in/out, takeoff estimator, quote by text, site photos and 811 log, photo change orders, complete job with photos, rain day and emergency call-outs. Works with no signal: the day's route is saved on the phone, and clock-ins, timers, site logs, photos, change orders, estimates and completed jobs are saved and sent when back in range. Moving a day (rain day, emergency) needs signal |
| Admin site (web) | Owner and office | Leads, customers, jobs, estimates, price book, schedule board and crews, time, Books, reports, settings, team and plan |
| Company website | The contractor's homeowners | A branded page at the company's own address (`<company-id>.<customer domain>`) with the services it chose, in English and Spanish, and a "Request a bid" form that files a lead and texts the contractor |
| Homeowner pages (from a text) | The contractor's homeowners | Estimate with e-signature and deposit, change order approval, bill with sign-off and payment, pre-pay plans, save a card |

Everything is in **English and Spanish**, for the crew and for the homeowner, switched with one tap.

## The pillars, with the features behind them

(Plan names show where a feature starts; see `pricing-and-plans.md`.)

1. **Estimates in minutes, from trench measurements to a texted link.**
   - Drainage takeoff: trench length/depth/width to pipe, gravel tonnage and filter fabric, priced from your own material prices (Free Starter).
   - Sight-level slope tool: the phone camera and motion sensors measure fall; the photo is watermarked with the reading as gravity proof for the homeowner (every plan).
   - Price book and estimate templates; "Customer sees" preview; revisions with version history.
   - Other trades, in the crew app: a quote from the price book, started from a template for the work the company does (landscaping, hardscape, irrigation), with quantities set on the spot; calculators size mulch, soil or rock, sod, seed, plants, edging, pavers with base and sand, and retaining wall block from measurements, and price mowing per 1,000 sq ft of lawn. Works with no signal (every plan).
   - Starter price book by trade (every plan), loaded for the trades the company picks, at typical prices it changes to its own. Templates: Weekly mow + edge and Mulch bed refresh (landscaping); Paver patio, 12x12 ft (hardscape: pavers, base gravel, polymeric sand, crew hours, plate compactor, trip charge); Add a sprinkler zone (irrigation: a zone valve, about 100 ft of 1 in pipe, six spray heads, crew hours, trip charge); French drain, 50 ft (drainage). Items include bedding sand, retaining wall block and caps (hardscape) and spray and rotor heads, zone valves and a controller (irrigation). No irrigation calculator: irrigation is quoted from the template and price book.
   - Send quote: one tap texts the homeowner their estimate link, in English or Spanish.
   - Automatic follow-up texts at 48 hours and 5 days (sooner if the estimate expires first); they stop the moment the homeowner approves, declines, pays or texts STOP (Solo Founder).
   - $350 minimum charge floor for small repairs; recurring maintenance, like a mowing visit, has its own minimum per visit, $35 to start (Solo Founder).
2. **Get paid faster.**
   - Homeowner signs on their phone (typed or drawn) and pays the deposit by card in the same page (Stripe).
   - Text-to-pay final bill with completion photos and sign-off.
   - Check and cash (every plan; held back until merged and deployed, see claims-and-compliance.md): the office or the crew app records it, all of the balance or part of it, and the customer gets the same receipt text a card payment sends, with what's left when it's part. The rest can be paid by card from the same bill.
   - **Paid into your own Stripe account** (every plan; held back until launch, see claims-and-compliance.md): connect the Stripe account you already use or set one up from TruckSide; the money goes straight to it and Stripe pays out to your bank. TruckSide keeps 0.5% of each payment; Stripe's fees are separate.
   - **Google review request at the end of every project** (every plan, Free Starter included): when a job is completed, the customer gets one text thanking them, with a link to the company's Google review page, 2 hours later by default (the company picks 0-72 hours), between 9 AM and 6 PM, in English or Spanish. Off until the owner turns it on in Settings with the review link. The office can send it now or cancel it from the job page.
   - Card on file and pre-pay season plans for recurring stops (Solo Founder); the plan offer fills in from the stop's season and the visits on its schedule.
   - Photo change orders ("Scope Creep Shield") approved with one tap (Solo Founder).
   - QuickBooks Online: payments and payout deposits posted automatically (Solo Founder). **Two-way sync** (Crew Pro): customers, price book, invoices and payments kept the same in both apps; a check recorded in QuickBooks marks the TruckSide bill paid. Books export (CSV/Excel with processor fees) on every plan.
3. **Run the crew from a phone that works with no signal.**
   - Schedule board, crews, day routes; drag to reorder (Free Starter). 1-tap route optimization with real driving times (Crew Pro).
   - Rain day: move a whole day's route and text every customer in one tap (Solo Founder).
   - Recurring stops (every plan): a season that repeats every year (say March 15 to November 15), optionally every other week from a day in the fall; off season the stop is off the route and not billed. Skip a single visit from the office or the crew app (works with no signal): it leaves that day's route, isn't billed, and the customer can be texted their next visit date.
   - **Emergency call-outs** (Crew Pro): when a flooded basement pulls a crew off its route, two taps on the crew app's Today screen move that crew's stops still to do to the front of the next workday, in order, and text those customers the company's own emergency message (English or Spanish). Stops already finished or started stay; other crews keep their day.
   - **Automatic customer updates, deposit to first day**, so homeowners never call to ask "when are you coming?": a booking confirmation text and email with the receipt when the deposit lands (every plan); then a "still on the schedule" text every week or so, a site-prep checklist a week before (gates, pets, sprinkler lines, 811), a 48-hour confirmation with the start time and the weather forecast, and an "On my way" text with an ETA when the crew lead taps it in the crew app (Solo Founder). Before a job has a date, the office sets a target week and the texts use it; when the date moves, the next text says the new one.
   - Pre-work photo and 811 markout log with watermarked photos and a homeowner baseline report (Solo Founder); crew can't start a job without it (Crew Pro).
   - Costs and margins hidden from crew on every plan; custom role permissions (Crew Pro).
   - Production kickoff checklist from approved estimate to mobilization; schedule history (Crew Pro).
4. **Know which jobs make money.**
   - Job timer, $/hr profitability badges against your target rate (Solo Founder).
   - Job costing against the estimate, quoted vs actual labor (Solo Founder).
   - Rate audit: which recurring customers earn under target and what to reprice (Crew Pro).
   - Business overview and follow-up report on the dashboard.

Also: two-way texting with customers, email, customer import from Jobber/Yardbook/QuickBooks/GorillaDesk/CSV/Excel ("switch in 2 minutes"), and the way back out: the owner can export all the company's data any time, on every plan (spreadsheets, a full JSON copy and every photo), proof of insurance shown to homeowners, company logo and colors on everything the homeowner sees.

## Proof points you can show today

Every number on the site must be one we can show (style guide). These are true of the product now:

- One tap sends a quote with its link; the scripted office flow from bid request to booked job takes 18 taps (`clickthrough/baseline.json`, flow D5).
- Homeowner signs and pays the deposit in 4 taps (flow D4).
- Rain day: whole day moved and every customer texted in 3 taps (flow D8).
- Emergency call-out: the rest of a crew's day moved and those customers texted in 2 taps, with the finished stop left in place (flow D10).
- 139 features across the apps (`feature-list.md`).
- Works offline in the crew app; English and Spanish everywhere.

Not yet provable (need real customers): time saved per bid, % of quotes recovered by follow-ups, days-to-paid, reviews gained from review requests. Leave them off until measured. The platform tracks follow-up conversions (Follow-up report) and import sources, so these can be measured.
