# Screenshots

**Retaken with the TruckSide logo (2026-10-30).** Every click-through screen (product-flows/, product-flows-es/) and the "Export your data" screens were retaken after the rename and the new logo (TruckSide #273), so the admin sidebar, sign-in, the crew app's Account screen and the "Powered by" lines show TruckSide and the shovel route logo. admin-quickbooks-two-way.png keeps its PR #209 rendering with the name corrected in its text. The other crops and crew app screens never showed the logo or the old name.

Real product screens from the scripted click-through (clickthrough/ in the app repo), run 2026-10-30 with `node clickthrough/run.js --no-branding --spanish` on sample data: company "Acme Drainage" in Knoxville, TN; customers Jane Whitaker, Rosa Delgado. Phone screens are an iPhone 13 at 3x (1170 px wide); desktop screens are 1280 px wide.

Notes before using them:
- The sample company skipped the logo upload, so the app chrome (admin site and crew app) is TruckSide Dark Slate.
- From a branded run the same day, with the sample company's own logo (a navy "AD" badge and "Acme Drainage") and the color picked from it (the white-label feature): the homeowner pages (D4-01 to D4-04, D6-04, D6-05, D7-04, D7-05), the company website (D5-01) and S1-05.
- S1-03 (Google sign-in) and S1-11 (Stripe Checkout) show test stand-ins, not the real Google/Stripe pages. Don't publish those two.
- Online payments run against a stand-in for Stripe (TruckSide #275), so the estimate and bill pages show their real Pay buttons: D4-03 is the deposit button, D4-04 the deposit received after paying, and D7-04 the bill with the deposit credited and **Pay $807.20**. Every Pay button on the homeowner pages is in the company's color (navy for the sample company). Card entry on Stripe's page isn't pictured.
- Per the style guide: put phone screens in a real phone frame, in a real yard; never real customer data.

## Spanish (product-flows-es/, admin-es/)

The same screens, same file names, with the app in Spanish, from the same 2026-10-30 runs (D10-02 is new). The homeowner pages, company website and S1-05 come from a branded `--spanish` run, like their English versions. The flows tap in English and switch each screen to Spanish for its picture, so the state on each screen is the same as in English.

- The app's own text is in Spanish; the sample data the flows type (job names such as "French drain, back yard", price book items, the change order reason) stays in English. D3-05's text to Rosa is in English because it goes out in the customer's language.
- admin-es/ has Spanish crops of all four D9 report screens, from a run with the app's Spanish fixes for the dashboard, schedule dates and rate audit (RightHandyman PR #216). admin-es/ also has both review request screens (admin-review-request-sent.png, admin-review-request-settings.png), rendered in the same run with the admin site and the company's text language in Spanish, so the customer's text is in Spanish too. The other admin-*.png screens have no Spanish version yet.
- admin-es/ also has the Spanish "Exporte sus datos" screens (admin-export-data.png, admin-export-data-phone.png), retaken 2026-10-30.

## Company website (homeowner-company-website, homeowner-company-website-services, admin-website-services)

Company websites with the services each company chooses (TruckSide #290 and #292), 2026-10-30, from the #292 build against the in-memory API: sample company Acme Drainage (drainage and landscaping, the click-through's logo), whose Settings › Website shows French drains, Downspout and gutter drains, Grading and swales, Dry wells, a service of its own ("Crawl space drainage", in both languages) and Mulch and bed care. Spanish versions are in homeowner-es/ and admin-es/, with the page in Spanish. Hold them back with the feature (`launch.customerSite`).

## Check and cash payments (crew-record-payment, admin-record-payment, admin-partial-payment, homeowner-bill-partial-payment)

Receipts for check and cash and partial payments (TruckSide branch `ccr-994de391-54321m`), 2026-10-30: `node clickthrough/run.js --no-branding --only=S1,S2,D5,D4,D1,D2,D7 --keep-alive`, then the owner (Dana Reyes) recorded a $200 check on Jane Whitaker's finished French drain ($914.40, $457.20 deposit). Spanish versions are in admin-es/, crew-es/ and homeowner-es/, with the app (or the bill page, `?lang=es`) in Spanish. Hold them back with the feature (`launch.checkCashReceipts`).

## Crew app, other trades (crew-*.png, crew-es/)

The price book quote and the Measure calculators (RightHandyman #254, #257, #258), 2026-10-29: the crew app on Expo web in a 390 x 844 window at 3x (1170 px wide, like the phone screens above), signed in as a crew member of the sample company "Acme Drainage" (drainage, landscaping, hardscape and irrigation, with the starter price book), jobs "Front beds and patio" and "New sprinkler zone, side yard" (Jane Whitaker, 1428 Elm St) and "Back patio and retaining wall" (Rosa Delgado, 702 Laurel Ave), Knoxville. Retaken 2026-10-29 with RightHandyman #258, so each result offers only matching materials. The crew sees prices, never costs. crew-es/ has the same four screens with the app in Spanish; the price book items stay in English, as in the other Spanish screens. Put them in a phone frame.

## Lawn care (admin-*.png, crew-*.png; Spanish in admin-es/, crew-es/)

Seasons, skipping a visit, mowing, the minimum per visit and pre-pay plans from the season (RightHandyman #259-#263), 2026-10-30: the click-through harness on sample data, sample company "Acme Drainage" (all four trades, Crew Pro), customers Jane Whitaker (1428 Elm St) and Rosa Delgado (702 Laurel Ave), Knoxville, each with a "Weekly mow + edge" stop on Tuesdays, season March 15 to November 15, every other week from October 1. Taken on October 30, so the next visit is November 3 and the one after it March 16. Admin crops are at 2x (from a 560 px window for the job page, 760 px for Settings, 900 px for the customer page); crew app screens are Expo web at 390 x 844, 3x (1170 px wide), like the other crew screens. The Spanish screens have the app in Spanish; sample data (job names, price book items, "Minimum visit charge", the plan name) stays in English, as in the other Spanish screens, since the texts went out in English.

## Best candidates for the site

| File | Use |
|---|---|
| admin-customer-updates-log.png | Scheduling / Solo Founder: a job's "Customer updates" log on the admin site, showing the real booking and "still on the schedule" texts the customer got. Desktop, sample data, rendered from the PR #211 build. Best image for the "no more 'when are you coming?' calls" block |
| admin-schedule-update-settings.png | Scheduling: Settings › Job rules, "Customer schedule updates" (on/off, usual start time, time zone, how often). Desktop, PR #211 build |
| admin-export-data.png | Switch / Pricing (every plan): Settings › Company, "Export your data" (what's in the .zip and **Download all data**). Desktop 1280 px, sample data, TruckSide's own colors. Spanish in admin-es/ |
| admin-export-data-phone.png | The same section on a phone (390 px wide, 3x). Put it in a phone frame. Spanish in admin-es/ |
| admin-target-week.png | Scheduling: a job's target week in the Schedule card, before it's on a crew's route. Desktop, PR #211 build |
| admin-stops-under-target.png | Reports (Solo Founder): the dashboard's "Stops under your hourly target" card, with weekly stops to reprice and the worst stops. Crop of D9-01 |
| admin-business-overview.png | Reports (every plan): the dashboard's "How it's going" tiles for the last 30 days. Crop of D9-01 |
| admin-rate-audit.png | Reports (Crew Pro): the rate audit, recurring customers lowest $/hr first, two flagged "Reprice or drop". Crop of D9-02 |
| admin-stop-rate-badges.png | Reports / Scheduling: a crew's day route with a green $85/hr and a yellow $57/hr "Low margin" badge. Crop of D9-03 |
| admin-review-request-sent.png | Payments (every plan): a completed job's "Review request" card on the admin site, with the Google review request text the customer got. Admin site in a 520 px wide window at 2x (976 px), so the text stays readable at site sizes; sample data, rendered 2026-10-19 from the RightHandyman branch `ccr-fd15399f-v449lm` build. Best image for the review request block |
| admin-review-request-settings.png | Payments / Settings (every plan): Settings › Job rules, "Google review requests" (review link, on/off, when to send, language). Same window and build |
| crew-pricebook-quote.png | Landscaping (every plan): the crew app's price book quote started from the "Mulch bed refresh" template, with the yards of mulch, crew hours and trip charge to adjust. Phone, 390 px wide at 3x (1170 px); Spanish in crew-es/ |
| crew-measure-pavers.png | Landscaping (every plan): the crew app's Measure card on a 144 sq ft paver patio: 159 sq ft of pavers, 2.2 yd of compacted base and bedding sand, each matched to a price book item. Same size; Spanish in crew-es/ |
| crew-measure-wall.png | Hardscape (every plan): the Measure card on a retaining wall 20 ft long and 2 ft high: 63 wall blocks and 16 caps, matched to Retaining wall block and Wall cap. Phone, 1170 px; Spanish in crew-es/ |
| crew-zone-template.png | Irrigation (every plan): the price book quote started from the "Add a sprinkler zone" template (zone valve, 100 ft of 1 in pipe, six spray heads, crew hours, trip charge) for "New sprinkler zone, side yard". Phone, 1170 px; Spanish in crew-es/ |
| crew-measure-mowing.png | Landscaping (every plan): the crew app's Measure card on a 6,200 sq ft lawn: 6.2 × 1,000 sq ft of lawn to mow, matched to "Mowing, trim and blow (per 1,000 sq ft)". Phone, 1170 px; Spanish in crew-es/ |
| crew-skip-visit.png | Scheduling / landscaping (every plan): Complete Today's Visit, "Not doing this visit?", with the reason "Customer away" and **Text the customer** on. Phone, 1170 x 1992 (scrolled to the skip card, the size the site's phone frame shows); Spanish in crew-es/ |
| crew-new-job-recurring.png | Landscaping (every plan; the minimum it mentions is Solo Founder): New Estimate › a new job to quote, with **Recurring visits** on. Phone, 1170 px; Spanish in crew-es/ |
| admin-stop-season.png | Scheduling / landscaping (every plan): a weekly stop's season on its job page, "Mar 15 to Nov 15 · every other week from Oct 1", and its upcoming visits going from Nov 3 straight to Mar 16. 2x crop, 1056 px; Spanish in admin-es/ |
| admin-skip-visit.png | Scheduling (every plan): skipping the Nov 3 visit from the job page, reason "Customer away", **Text the customer, with their next visit** checked. 2x crop; Spanish in admin-es/ |
| admin-prepay-from-season.png | Payments (Solo Founder): offering a pre-pay plan filled in from the season: 2027 season, Mar 15 - Nov 15, 32 visits × $45 less 10% = $1,296.00, with the English / Español choice for the text. 2x, 1192 px; Spanish in admin-es/ |
| admin-minimum-per-visit.png | Estimates / landscaping (Solo Founder): Settings › Job rules, the $350 project minimum next to the $35 minimum per visit and its own line, "Minimum visit charge". 2x crop; Spanish in admin-es/ |
| admin-quickbooks-two-way.png | Payments / Crew Pro: QuickBooks two-way sync card (Settings › Integrations), with a customer match to review. Desktop, sample data, rendered from the PR #209 build |
| crew-record-payment.png | Payments (every plan): the crew app's Invoice card on a finished job, recording $100.00 cash toward the $257.20 still owed after a $200 check: "Part of the balance: $157.20 will still be owed. The customer is texted a receipt." Phone, 1170 x 1992; Spanish in crew-es/. Best image for the cash and check block |
| admin-record-payment.png | Payments (every plan): the admin site's Invoice section with the Record a payment form open: Check, $200.00 of the $457.20 balance, note "Check #1042", and the partial payment hint. 2x crop, 2048 px; Spanish in admin-es/ |
| admin-partial-payment.png | Payments (every plan): the same Invoice after recording it: Paid so far −$200.00, Balance due $257.20, "$200.00 paid by check Oct 30, 2026 · Check #1042" and "Payment recorded. Texted the customer a receipt." 2x crop; Spanish in admin-es/ (without the one-time confirmation line, and with the note as typed in English) |
| homeowner-bill-partial-payment.png | Payments (every plan): the homeowner's bill after the check: Deposit paid, "Payment received October 30, 2026 −$200.00", Balance due and **Pay $257.20**. Phone, 1170 x 1992; Spanish in homeowner-es/. From the unbranded run, so the Pay button is TruckSide orange, not the company's color |
| homeowner-company-website.png | Company website (every plan): the top of Acme Drainage's website on a phone, its logo, the headline for a company with more than one trade and **Request a Bid**, with "What we do" starting below. Phone, 1170 x 1992; Spanish in homeowner-es/. Best image for the company website block |
| homeowner-company-website-services.png | Company website (every plan): the same page scrolled to "What we do", the services the company chose. Same size; Spanish in homeowner-es/ |
| admin-website-services.png | Company website / Settings (every plan): Settings › Website, "Services on your website", 6 of 12, each with its trade (or "Your own") and Move up, Move down, Edit words and Remove. Admin site in a 520 px wide window at 2x (976 px wide); Spanish in admin-es/ |
| product-flows/D3-03.png | Hero / Estimates: trench takeoff on the phone |
| product-flows/D3-05.png | Estimates: quote texted from the driveway |
| product-flows/D4-01.png | Homeowner view: estimate page from the text |
| product-flows/D4-02.png | Homeowner view: e-signature |
| product-flows/D4-03.png | Payments: the accepted estimate's **Pay $457.20 deposit** button (card, Apple Pay or Google Pay on Stripe's page) |
| product-flows/D4-04.png | Payments: deposit received, "Your job is confirmed" |
| product-flows/D5-04.png | Estimates (desktop): line items, cost, markup, margin |
| product-flows/D5-06.png | Estimates (desktop): Send quote |
| product-flows/D1-01.png | Crew app: today's route |
| product-flows/D1-03.png | Profitability: 1-tap job timer |
| product-flows/D2-03.png | Site safety: 811 ticket |
| product-flows/D2-04.png | Site safety: markout photos |
| product-flows/D6-02.png | Change orders: photo + price |
| product-flows/D6-05.png | Homeowner approves a change order |
| product-flows/D7-03.png | Get paid: complete job with photos |
| product-flows/D7-04.png | Get paid: homeowner bill |
| product-flows/D8-02.png | Scheduling: rain day |
| product-flows/D10-02.png | Scheduling: emergency call-out (Crew Pro). Spanish pages: D10-01 |
| product-flows/S1-14.png | Onboarding: import from Jobber |
| product-flows/D5-01.png | Company website bid request form |
| product-flows/S1-05.png | Branding: company logo & colors |

## S1 · Owner sets up the company

| File | Step | Screen |
|---|---|---|
| product-flows/S1-01.png | 1. Open the sign-up page | Sign in › Create a company |
| product-flows/S1-02.png | 2. Name the company | Create your company |
| product-flows/S1-03.png | 3. Sign up with Google | Google account chooser › Dashboard |
| product-flows/S1-04.png | 4. Set the alert phone | Settings › Company |
| product-flows/S1-05.png | 5. Upload the logo (branded run) | Settings › Logo & colors |
| product-flows/S1-06.png | 6. Load the starter price book | Price book › Items |
| product-flows/S1-07.png | 7. Set material prices | Price book › Material prices |
| product-flows/S1-08.png | 8. Add a crew | Schedule › Crews |
| product-flows/S1-09.png | 9. Upload proof of insurance | Settings › Insurance |
| product-flows/S1-10.png | 10. Invite a crew member (hits the seat limit) | Settings › Team |
| product-flows/S1-11.png | 11. Upgrade to Crew Pro | Upgrade dialog › Stripe Checkout (stand-in) |
| product-flows/S1-12.png | 12. Send the invite again | Settings › Team |
| product-flows/S1-13.png | 13. Sign in to the crew app | Crew app › Account |
| product-flows/S1-14.png | 14. Import customers from Jobber | Crew app › Import customers |

## S2 · A crew member joins

| File | Step | Screen |
|---|---|---|
| product-flows/S2-01.png | 1. Tap the link in the invite text | Text message › join page |
| product-flows/S2-02.png | 2. Open the app from the join page | Join page › crew app |
| product-flows/S2-03.png | 3. Pick your crew | Crew app › Today |

## D5 · Office: bid request to booked job

| File | Step | Screen |
|---|---|---|
| product-flows/D5-01.png | 1. Homeowner requests a bid on the website | Company website › Request a bid |
| product-flows/D5-02.png | 2. Open the new bid request | Admin › Leads › lead |
| product-flows/D5-03.png | 3. Convert the lead to a job | Lead › Convert to job › Job |
| product-flows/D5-04.png | 4. Start an estimate from a template | Job › New estimate › Estimate |
| product-flows/D5-05.png | 5. Set a 50% deposit | Estimate › Edit |
| product-flows/D5-06.png | 6. Text the customer the quote | Estimate › Send quote |
| product-flows/D5-07.png | 7. Book the job on today's route | Job › Schedule |

## D4 · Homeowner signs and pays the deposit

| File | Step | Screen |
|---|---|---|
| product-flows/D4-01.png | 1. Open the estimate from the text | Text message › estimate page |
| product-flows/D4-02.png | 2. Sign and accept | Estimate page › Ready to go ahead? |
| product-flows/D4-03.png | 3. Deposit | Estimate page › Pay your deposit |
| product-flows/D4-04.png | 4. Pay the deposit by card | Stripe Checkout (stand-in) › estimate page |

## D1 · Crew starts the day

| File | Step | Screen |
|---|---|---|
| product-flows/D1-01.png | 1. Open today's route | Crew app › Today |
| product-flows/D1-02.png | 2. Clock in | Crew app › Clock |
| product-flows/D1-03.png | 3. Start the job timer | Crew app › Today › stop |
| product-flows/D1-04.png | 4. Open the job | Crew app › Job |

## D2 · Pre-work site log, then start

| File | Step | Screen |
|---|---|---|
| product-flows/D2-01.png | 1. Open the site log | Crew app › Job › Pre-Work Site Log |
| product-flows/D2-02.png | 2. Photograph the site as found | Site log › 1. The site as you found it |
| product-flows/D2-03.png | 3. Enter the 811 ticket | Site log › 2. 811 utility marks |
| product-flows/D2-04.png | 4. Photograph the marks from each angle | Site log › 811 angles |
| product-flows/D2-05.png | 5. Save the log | Site log › Save |
| product-flows/D2-06.png | 6. Start the job | Crew app › Job |

## D6 · Photo change order

| File | Step | Screen |
|---|---|---|
| product-flows/D6-01.png | 1. Open a change order | Crew app › Job › Change Order |
| product-flows/D6-02.png | 2. Photograph and price the extra work | Change Order |
| product-flows/D6-03.png | 3. Send it for approval | Change Order › sent |
| product-flows/D6-04.png | 4. Homeowner opens the text | Text message › change order page |
| product-flows/D6-05.png | 5. Homeowner approves | Change order page |

## D7 · Finish the job and get paid

| File | Step | Screen |
|---|---|---|
| product-flows/D7-01.png | 1. Stop the job timer | Crew app › Today › stop |
| product-flows/D7-02.png | 2. Clock out | Crew app › Job |
| product-flows/D7-03.png | 3. Complete the job with photos | Crew app › Complete Job |
| product-flows/D7-04.png | 4. Homeowner opens the bill | Text message › invoice page |
| product-flows/D7-05.png | 5. Homeowner signs off | Invoice page › Happy with the work? |

## D3 · Quote a drain on site

| File | Step | Screen |
|---|---|---|
| product-flows/D3-01.png | 1. Start a new estimate in the app | Crew app › Estimates › New Estimate |
| product-flows/D3-02.png | 2. Start a job for the neighbor | New Estimate › Quote a New Job |
| product-flows/D3-03.png | 3. Take off the trench | New Estimate › takeoff |
| product-flows/D3-04.png | 4. Price the labor and create the estimate | New Estimate › labor |
| product-flows/D3-05.png | 5. Send the quote by text | Estimate › quote review |

## D8 · Rain day

| File | Step | Screen |
|---|---|---|
| product-flows/D8-01.png | 1. Open today's route | Crew app › Today |
| product-flows/D8-02.png | 2. Move the day for rain | Crew app › Today › Rain day |

## D10 · Emergency call-out

Setup books three weekly downspout and catch basin checks on today's route for Crew A and times the first one as done. Then the owner taps Emergency and confirms (2 taps): the finished stop stays, the other two move to tomorrow, and both customers get the emergency text. From RightHandyman PR #224 (Crew Pro), `--no-branding`, 2026-10-21.

| File | Step | Screen |
|---|---|---|
| product-flows/D10-01.png | 1. Open today's route | Crew app › Today, with **Emergency: clear the rest of the day** |
| product-flows/D10-02.png | 2. Clear the rest of the day | Crew app › Today: "Moved 2 stops to Tomorrow. 2 customers are being texted.", the finished stop still there |

Spanish: product-flows-es/D10-01.png only. In the Spanish run the notice on D10-02 stays in English (it's written when the button is tapped, before the screen switches to Spanish), so it isn't included; Spanish pages use D10-01.

## D9 · Which jobs make money

Setup books four weekly yard drain checks for the imported customers (two on each of two weekdays last week, $60 to $120 a visit) and works four weeks of past visits on them through the API: clock in, job timer, clock out, with some visits running long. Times are the crew's job timer; the target is the default $60/hr.

| File | Step | Screen |
|---|---|---|
| product-flows/D9-01.png | 1. Open the dashboard | Dashboard › How it's going, Stops under your hourly target |
| product-flows/D9-02.png | 2. Open the rate audit | Rate audit |
| product-flows/D9-03.png | 3. Open a day's route | Schedule › crew day |
