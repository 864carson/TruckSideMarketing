# Feature list (156 features)

Every user-facing feature, by app and area, with the plan that has it by default. Generated from src/config/featureInventory.js (2026-10-30). Same data: ../data/features.json.

## Admin site

### Account & sign-in

- **Self-serve company sign-up** (All plans): Name your company, pick a company ID and the work you do (drainage, landscaping, hardscape, irrigation), and sign up with your email and a password, or with Google or GitHub; the account starts on Free Starter.
- **Google / GitHub sign-in** (All plans): One-tap sign-in with Google or GitHub; sessions refresh automatically and can be signed out on every device.
- **Email and password** (All plans): Sign up and sign in with your email and a password, no Google or GitHub account needed; Forgot password emails a code. Set or change it under Your account (your name in the sidebar); changing it signs your other devices out and emails you.
- **Two-step sign-in** (All plans): Under Your account: scan a QR code with an authenticator app, and signing in (password, code, Google or GitHub) also takes the app's 6-digit code. Ten one-time recovery codes for a lost phone; the owner can turn it off for someone who lost theirs (Settings > Team).
- **Require two-step sign-in** (All plans): Settings > Team: the owner requires two-step sign-in for everyone. Anyone without it is walked through setting it up the next time they open TruckSide, in the admin site or the crew app, and can't do anything else until they do; they're emailed when it's turned on. Shows who hasn't set it up yet.
- **Two-step codes by text** (All plans): Under Your account, or when the company requires two-step sign-in: get the code by text at your mobile number instead of from an authenticator app. Each sign-in texts a new code; ask for another if it doesn't come. Recovery codes work the same.
- **Breached-password check** (All plans): A new password that has shown up in a data breach is refused, checked with Have I Been Pwned without the password ever leaving TruckSide.
- **Passkeys** (All plans): Sign in with Face ID, Touch ID, Windows Hello or a fingerprint, with no company ID or password. Add one on each computer or phone under Your account; name, remove, and see when each was last used.
- **English & Spanish** (All plans): Every admin screen switches between English and Spanish with a flag button.

### Settings

- **Company settings** (All plans): Company name, the work you do, alert phone for business texts, estimate validity (days), logo URL and contract terms.
- **Logo & colors (branding)** (All plans): Upload a logo; brand colors are pulled from it (or picked) and applied to the admin, crew app, website, estimate pages and emails, with contrast rules that keep everything readable in sunlight.
- **Proof of insurance** (All plans): Upload certificates of insurance (PDF/photo); tracks expiry, warns before renewal, and shows current certificates on estimates.
- **Support access log** (All plans): Owners see every time TruckSide support opened their account and what sensitive data was revealed.
- **Choose your website's services** (All plans): Pick the services your website shows from a standard list for your trades, put them in your order, reword them and add your own, in English and Spanish, plus your own headline.
- **Export your data** (All plans): The owner downloads everything the company has in one .zip: spreadsheets (customers in columns other CRMs import, jobs, estimates, invoices, payments, expenses, time, price book, team, texts, emails), a complete JSON copy of every record and setting, and every photo, receipt and insurance certificate.
- **Google review requests** (Free Starter): Turn the automatic review request on or off, paste the Google review link, and pick the delay and the language. Every plan.

### Team

- **Team members & invites** (Solo Founder): Invite people by email, set role and pay/billing rates, cancel invites, remove people.
- **Per-person 'can see costs' grant** (All plans): Let one trusted lead see costs and margins without making them an admin.
- **Custom role permissions** (Crew Pro): Choose what Admins and Members can do (e.g. members can't delete customers, can't see costs); takes effect on the next click.
- **Costs & margins hidden from crew** (All plans): By default crew members see only customer prices, never costs, markup or margins.

### Plan & billing

- **Plan & billing tab** (All plans): Current plan, customer usage bar ('18 / 25 Free Properties Used'), seats, upgrade, Stripe billing portal and extra-seat allocator.
- **Upgrade prompt** (All plans): Any plan-limited action opens an upgrade dialog with plan comparison, monthly vs annual (2 months free) and one click into checkout.

### Leads

- **Leads pipeline** (All plans): Open leads with count and estimated value, filtered by stage (New, Qualified, Proposal sent, Won, Lost); website requests badged and sorted to the top.
- **Add a lead** (All plans): Record a phone-in lead for a new or existing customer.
- **Lead detail & convert to job** (All plans): Move a lead through stages, mark lost with reason, reopen, or convert it into a prefilled job.

### Customers

- **Customer list & search** (All plans): Search by name, company, email or phone; Needs-review badges for imported records.
- **Customer detail** (All plans): Contact details, jobs, properties, messages, billing and activity timeline in one place; duplicate email/phone warning.
- **Properties (multiple sites per customer)** (All plans): Each customer can have several properties (home, rental, church) with their own address and map location; jobs point at a property.
- **Activity timeline** (All plans): Per-customer history: follow-up texts, rain moves, change orders, site logs, imports, payments synced.
- **Language per customer** (All plans): On the customer form: English, Español, or the company default. Every text and email TruckSide writes to them goes out in it (schedule updates, rain days, receipts, change orders, site logs, review requests, follow-ups, bills and visit charges), with links opening their pages in it.

### Jobs

- **Jobs list** (All plans): All jobs by status.
- **Create / edit job** (All plans): Customer, title, site/property, description, fixed price or time & materials, crew hours per visit, type of work, 811 locate required (off by default for recurring maintenance), weather sensitive, crew notes.
- **Job detail** (All plans): Details, schedule, pre-work status, pricing (quoted vs actual labor), change orders, estimates, site logs, time, messages and activity; start/complete/cancel.
- **Production kickoff checklist** (Crew Pro): Approved estimate becomes a kickoff: signed contract, payment schedule / progress billing, 811 locate, permits, equipment rentals, materials order list, site plan, and a ready-to-mobilize checklist.
- **Job costing vs estimate** (Solo Founder): Compare the estimate's cost by category with actual expenses and crew labor.
- **Delete customers / jobs** (All plans): Delete with a clear warning of everything that goes with it.
- **Target week & customer updates** (Solo Founder): Set the week a job should start before it's on the route; see every schedule update the customer got and what goes out next.
- **Review request** (Free Starter): On a completed job: when the review request goes out or went out, the text, and Send now or Cancel.

### Estimating

- **Estimates list** (Free Starter): Drafts, sent, approved, declined and expired estimates.
- **Estimate editor** (Free Starter): Line items (materials, labor, equipment, subcontract, travel) with cost, markup and live margin; tax, deposit, payment terms, scope included/excluded, internal notes.
- **Estimate from template or price book** (All plans): Start from a template (e.g. 'French drain, 50 ft') or add catalog items.
- **'Customer sees' preview** (All plans): Toggle to preview exactly what the customer's link shows (no costs).
- **Revisions & version history** (All plans): Revise sent/declined/expired estimates into new versions; full version chain kept.
- **Record approval / rejection by staff** (All plans): Record a verbal yes or signed paper copy.
- **Share links: new link / turn off link** (All plans): Issue a fresh link (old one stops working) or switch a link off; links expire after the validity period.
- **Deposit settings & record deposit** (Free Starter): None / percent / fixed deposit with live preview and terms-mismatch warning; record check or cash deposits.
- **Contract terms** (All plans): Standard terms (access, buried utilities, site conditions, warranty) on every estimate, plus a term for each kind of work you do (plant care, pavers and block, irrigation systems); replace with your own.
- **Minimum charge floor** (Solo Founder): Holds estimates to a minimum (default $350) with a 'Mobilization & Base Service Fee' line; per job type amounts; itemized or bundled; optional terms note; waive or set a custom minimum per estimate.
- **Minimum per visit** (Solo Founder): Settings > Rules: recurring maintenance, like a mowing visit, is held to its own minimum ($35 to start), not the project minimum. In the crew app, New Job has a Recurring visits switch for landscaping companies.
- **Change order by estimate revision** (All plans): Revise an approved estimate as a change order (new version, original approval kept).

### Price book

- **Price book items** (All plans): Searchable catalog with cost, markup and customer price; add, edit, hide items; starter items and templates for each kind of work you do.
- **Estimate templates** (All plans): Reusable line-item packages with totals as you type.
- **Material prices for takeoffs** (Free Starter): Your costs for pipe per ft, gravel per ton, fabric per roll and dump per cu yd; defaults used until set.

### Follow-ups

- **Follow-up text settings** (Solo Founder): Turn on/off, set 1-2 touchpoints, delays and message templates with live preview.
- **Follow-up status & stop** (Solo Founder): See when each reminder goes out or what happened; stop by hand.

### Change orders

- **Change orders on job** (Solo Founder): See, resend or withdraw change orders; approved amounts added to the job total and invoice.

### Site safety

- **Site log rules** (Solo Founder): Require log or not, minimum photos, max distance from site, homeowner copy by text/email.
- **Site logs on job / customer file** (All plans): Every log for a job or customer for dispute protection.

### Scheduling

- **Weekly schedule board** (Free Starter): Each crew's Mon-Fri with stops and hours booked against capacity (over capacity in red).
- **Crews** (Free Starter): Add, edit, deactivate or delete crews with daily hours and yard location.
- **Smart scheduling recommendations** (All plans): Ranks every crew and weekday by the driving the new job adds; weekly, bi-weekly or one-time; capacity warnings.
- **Day route view** (All plans): Stops in driving order with miles, drive time, work hours.
- **One-tap route optimization** (Crew Pro): Reorder a day for shortest drive time or distance; respects locked stops and customer time windows; reports savings. Live traffic with Google/Mapbox.
- **Manual re-sequencing & lock / set time** (All plans): Move stops up/down, lock in place, pin to a requested time.
- **Schedule history** (Crew Pro): Who scheduled, moved, reordered or locked what and when.
- **Rain day: batch reschedule** (Solo Founder): Move a whole day's stops for all/selected crews to another date in one step, keeping order, and text every customer the new date.
- **Skip a visit** (All plans): A weekly or bi-weekly stop's next visits on its job page; skip one with a reason (customer away, lawn dormant) and it leaves that day's route and isn't billed; undo any time. Optionally text the customer, with their next visit.
- **Seasons on recurring stops** (All plans): On a weekly or bi-weekly stop's job page: the part of the year it runs (say, March 15 to November 15, or across the new year, November 15 to March 15, for snow removal), every year, and optionally every other week later in the season. Off season it's off the route and not billed. A pre-pay plan offer fills in from the season and the visits on the schedule.

### Time tracking

- **Timesheets** (All plans): Who's on the clock now; weekly timesheet by person with total and billable hours.
- **Manage time entries** (All plans): Add time after the fact, edit, clock out someone who forgot, delete; overlap checks.
- **Quoted vs actual labor** (Solo Founder): Compare quoted labor hours/cost with actual tracked time on a job.
- **Time & materials true-up / finalize pricing** (All plans): T&M jobs bill actual hours x billing rate; finalize locks the price and time entries.

### Profitability

- **Target hourly rate** (Solo Founder): Set target revenue per labor hour (default $60), per job type.
- **Stop profitability badges** (Solo Founder): Green / yellow / red $/hr badge on each timed stop in the schedule; correct a stop's time with a reason.
- **Job hourly rate section** (Solo Founder): Job page shows revenue per labor hour vs target.
- **'Stops under your hourly target' dashboard card** (Solo Founder): Stops under target, money left on the table, worst stops/customers, weekly stops to reprice with suggested price.
- **Rate audit report** (Crew Pro): Every timed stop grouped by customer and property; lowest $/hr first; 'Reprice or drop' flags for recurring clients.

### Getting paid

- **Job invoice** (All plans): See invoice, record check/cash payment (all of the balance or part of it; the customer is texted a receipt), resend link.
- **Online payments to your own Stripe account** (All plans; held back until launch): Settings › Integrations: connect the Stripe account you already use, or set one up with Stripe from TruckSide. Customer payments go straight to that account and Stripe pays out to your bank; TruckSide keeps 0.5% of each payment, Stripe's processing fees are separate. Owners are emailed if Stripe pauses payments or payouts. US businesses, US dollars.
- **Card on file (save-a-card link)** (Solo Founder): Text the customer a link to save a card for recurring visits; card details never touch TruckSide.
- **Pre-pay season plans** (Solo Founder): Offer a season of visits with up to 25% discount; customer pays by link; visits draw down automatically.
- **Customer billing section** (All plans): Card on file, price per visit, plans remaining, visit charges.

### Accounting

- **QuickBooks Online sync** (Solo Founder): Every card payment posted as a journal entry split into net, Stripe fee and revenue; payouts posted as one bank deposit so the bank feed reconciles line for line. Account mapping and sync log.
- **QuickBooks sync badges & Retry Sync** (Solo Founder): Synced / Pending / Failed / Needs review badge on every payment, one-tap retry.
- **QuickBooks two-way sync** (Crew Pro): Customers and price book items sync both ways (newer edit wins); bills become QuickBooks invoices, payments become QuickBooks payments, and a payment recorded in QuickBooks marks the bill paid. First match links customers by email or phone and asks about the rest.
- **Books: accounting & tax export** (All plans): Ledger of money in (with Stripe fees, net, sales tax, deposits, refunds) and expenses for any date range, as CSV or formatted Excel for your CPA.
- **Expenses** (All plans): Log and edit expenses (materials, rentals, fuel, dump fees, permits) with vendor, tax and job.

### Messages

- **Two-way texting** (All plans): Text a customer; replies show in the conversation; delivery status and errors; STOP handling.
- **Your own texting number** (All plans; held back until launch): Settings › Texting number: a local number (needs the company's EIN) or a toll-free one for customer texts. TruckSide registers it with the phone carriers; until they approve it, texts come from TruckSide's number with the company name. Replies come straight to the company; calls to the number ring its alert phone. US only.
- **Email customers** (All plans): Send branded emails (company name, logo, colors) with delivery status.

### Dashboard

- **Dashboard** (All plans): Job counts by status, new website requests, open jobs.
- **'How it's going' business overview** (All plans): Leads, win and close rates, approved estimates, change orders, completed work, hours, what's waiting on customers; 7/30/90 days or year.
- **Minimum charge report** (Solo Founder): Estimates raised to the minimum and dollars captured.
- **Follow-up text report** (All plans): Texts sent, % of reminded estimates approved, recovered revenue.

## Crew app

### Account & sign-in

- **Google / GitHub sign-in** (All plans): Sign in from the phone with Google or GitHub; session kept in the phone's secure keychain.
- **Email and password** (All plans): Sign in from the phone with your email and password, or reset it with an emailed code; texted and emailed codes still work.
- **Two-step sign-in** (All plans): For anyone who turned it on in the admin site: after signing in, the code from their authenticator app, or a recovery code.
- **Face ID / fingerprint unlock** (All plans): Account > Unlock with Face ID (or Fingerprint): opening the app, or coming back after 5 minutes away, asks for your face or finger (or the phone's passcode) before showing anything. Set per phone.
- **Two-step codes by text** (All plans): When the company requires two-step sign-in, crews can set it up with a code texted to their phone, no app needed; each sign-in then texts a code to enter.
- **English & Spanish** (All plans): Every crew app screen in English or Spanish; quotes can be texted in the customer's language.

### Settings

- **Show insurance on site** (All plans): Crew can show the company's insurance certificates to a homeowner, even with no signal (saved on the phone).

### Plan & billing

- **Plan & billing screen** (All plans): Same plan, usage, upgrade, billing portal and seat controls from the phone.

### Leads

- **Leads list** (All plans): See open bid requests and where they stand.
- **Add lead / 'Neighbor wants a bid'** (All plans): Capture a new lead on site; matches existing customers by phone.

### Customers

- **Customer list** (All plans): Customer list with Needs-review badges and Mark reviewed.
- **Import customers from another CRM** (Free Starter): One-tap import from Yardbook, Jobber, QuickBooks, GorillaDesk or any CSV/Excel file; auto column matching, 3-customer preview, duplicate handling (skip / overwrite / keep both).
- **Language per customer** (All plans): Pick the language when adding a customer, or change it on the job screen when you find out on site; their texts and emails follow it.

### Jobs

- **Job kickoff (read-only)** (Crew Pro): Crew sees the office's mobilize checklist, 811 locate, permits, equipment, materials and site plan.
- **Job screen** (All plans): Directions, call, text, clock in, start job, change order, complete, balance due and 'Text the bill again'.

### Estimating

- **Drainage takeoff estimator** (Free Starter): Tap a job type (French drain, catch basin line, downspout extension, curtain drain), type the length; pipe, gravel, fabric and haul-off totals update live.
- **Sight-level slope measurement** (All plans): Camera viewfinder with crosshair and bubble level measures the yard's fall (in / 10 ft) with a pass/fail badge; freeze the reading with GPS.
- **Slope-aware takeoff & pump/catch-basin suggestions** (All plans): Trench deepens automatically for insufficient fall; offers catch basin or sump pump add-ons from the price book.
- **Quote review & one-tap text send** (Free Starter): Subtotals by materials/labor/disposal, deposit choice, editable text with link, reminder toggle, send by text with the company name at the start.
- **Estimates tab** (All plans): Drafts to send and quotes waiting on the customer; offline-created estimates shown as 'Not sent yet'.
- **Minimum charge banner** (Solo Founder): Below / above / waived strip on the quote with enforce switch and per-job minimum.
- **Landscaping & hardscape calculators** (All plans): Measure on the price book quote: mulch, soil or rock by area and depth; sod pallets; seed; mowing priced per 1,000 sq ft of lawn; plants by spacing; edging; pavers with base and bedding sand; retaining wall block and caps. Quantities round up to what you order and go on the estimate as your price book items; works with no signal.
- **Price book quote (any trade)** (All plans): New Estimate offers the drainage takeoff or a quote from the price book: start from a template for the work you do, add items, set quantities and a labor price; works with no signal. Companies that don't do drainage go straight to it.

### Follow-ups

- **Reminder toggle & stop reminders** (Solo Founder): Turn reminders on/off per quote; see next reminder; stop them.

### Change orders

- **Photo change orders** (Solo Founder): Photograph unexpected work (roots, rock) or an add-on, price it and text the homeowner a one-tap approval link in under 60 seconds.

### Site safety

- **Pre-work site photo log** (Solo Founder): Before digging, crew logs 3+ GPS/time-stamped photos of existing conditions.
- **811 markout verification** (Solo Founder): 811 ticket number, expiry date and a photo from each required angle (dig zone, property line, equipment path); warns on expired tickets.
- **Watermarked 811 markout photos** (Solo Founder): Ticket number, angle, GPS, time and address burned into markout photos.
- **Job start gate (no log, no start)** (Crew Pro): Crew can't start a job until the pre-work log (and 811 check) is done; owner/admin emergency override with reason.

### Scheduling

- **Rain Day button** (Solo Founder): Same batch move from the Today screen; needs signal (with none, nothing moves and the app says so).
- **Emergency call-out button** (Crew Pro): Two taps on the Today screen move the rest of your crew's day to the front of the next workday when an emergency pulls you off the route; stops already done or started stay, other crews keep their day.
- **Today: crew's route** (All plans): Today's stops for your crew in order, everything saved for offline use.
- **On my way** (Solo Founder): The crew lead taps On my way on a stop and the customer gets a text with an ETA in minutes from the phone's location.
- **Skip today's visit** (All plans): On the Complete Today's Visit screen: skip it with an optional reason, and optionally text the customer; off the route, not billed; works with no signal. If the crew does it anyway, it's billed as usual.
- **Seasons on recurring stops** (All plans): On a weekly or bi-weekly stop's job screen: see its season, and set or change it from the field (with permission to change jobs), across the new year too. Needs signal.

### Time tracking

- **Clock in / out** (All plans): Clock in on a job, see today's hours.

### Profitability

- **1-tap job timer on route stops** (Solo Founder): Start Job Timer / live ticker / Clock Out on each stop; adjust time if Start was forgotten.

### Getting paid

- **Complete job with photos** (Free Starter): Finished-work photos, then the customer is texted the bill automatically.
- **Complete today's visit (weekly stops)** (All plans): Photos, then the visit is billed automatically: pre-pay plan, card on file, or text-to-pay.

### Accounting

- **QuickBooks screen** (Solo Founder): Connect QuickBooks and fix sync issues from the phone.
- **Log expense with receipt photo** (All plans): Crew snaps a receipt and logs vendor, total, tax, category on a job.

### Messages

- **Call / text from job** (All plans): Call or text the customer from the job screen.

### Field reliability

- **Works with no signal (offline outbox)** (All plans): Clock in/out, start/complete jobs, visits, site logs, change orders, expenses and new estimates save on the phone and send when signal returns; never recorded twice.
- **Waiting to Send screen** (All plans): See unsent actions, retry or discard.
- **Photo capture** (All plans): Photos compressed, GPS/time stamped and uploaded automatically.
- **Light / dark mode** (All plans): Follows the phone's setting; high-contrast for sunlight.

## Company website

### Leads

- **Company website with bid request form** (All plans): A branded public site at your own web address, showing the services you offer in English and Spanish, with a 'Request a bid' form; spam-protected, files a lead and texts the company's alert phone.

## Customer pages

### Estimating

- **Watermarked 'Site gravity & elevation check' photo** (All plans): Customer sees the slope photo stamped with fall, pitch, GPS, date and company name as proof.
- **Customer estimate page** (Free Starter): Mobile page with company logo, line items, tax, deposit, balance, scope, terms, proof of insurance; Accept / Decline.
- **E-signature (typed + drawn)** (All plans): Typed name plus finger-drawn signature; permanent acceptance record (name, IP, time).
- **Pay deposit online** (Free Starter): Card, Apple Pay, Google Pay on the estimate page (Stripe); confirms the job and texts both sides.
- **Signed copy & receipt (print / PDF)** (All plans): Printable signed estimate with signature and deposit receipt.
- **Customer pages in English & Spanish** (All plans): Estimate, change order, invoice, billing and site log pages switch language.

### Change orders

- **One-tap change order approval page** (Solo Founder): Homeowner sees photos and price, taps Approve or Declines; permanent evidence record.

### Site safety

- **Homeowner baseline report** (Solo Founder): Optional text/email to the homeowner with a read-only page of the pre-work photos and 811 ticket.

### Getting paid

- **Invoice page & sign-off** (Free Starter): Completion photos, bill, Pay (Stripe), optional 'work is complete' sign-off.
- **Save-a-card & pre-pay pages** (All plans): Customer authorizes card for visits, or pays a pre-pay plan.

## Automated texts & email

### Follow-ups

- **Automatic estimate follow-up texts** (Solo Founder): Two reminder texts (48 h and 5 days by default) with the estimate link; stop automatically on approve, decline, deposit, revision or STOP.

### Scheduling

- **Rain delay customer texts** (Solo Founder): One text per affected customer with old and new date; respects opt-outs.
- **Emergency call-out customer texts** (Crew Pro): One text per moved customer in the company's own words (English or Spanish default), never "due to weather"; respects opt-outs.
- **Booking confirmation** (All plans): When the deposit lands (online or recorded by staff), the customer is texted and emailed a receipt naming the scheduled date or target week; the email lists the approved scope.
- **Automatic schedule updates** (Solo Founder): "Still on the schedule" every 7-10 days while the start is 2+ weeks out, the site-prep checklist a week before (text and email), and the 48-hour confirmation with the start time and the National Weather Service forecast.

### Getting paid

- **Text-to-pay invoice** (Free Starter): On completion, customer gets a text with photos and a Pay link for the balance (deposit already credited).
- **Payment confirmation texts** (All plans): Deposit received, payment received, card receipts to the customer; 'collected for 1428 Elm St!' to the company.
- **Google review request** (Free Starter): At the end of every project (2 hours after it's completed by default, 9 AM to 6 PM), the customer is texted a link to the company's Google review page, in English or Spanish; once per job, never after STOP.
