# Claims, guardrails and compliance

Check this before publishing any page.

## Don't claim

- **QuickBooks two-way sync -- only as it really works.** Built and merged in PR #209 (Crew Pro). Hold it back as a headline until it's deployed and has been run once against a real QuickBooks sandbox company. When you do describe it, stay inside these facts:
  - What syncs both ways: customers (name, email, phone, company, billing address) and price book items (name, price, active).
  - TruckSide bills become QuickBooks invoices, and payments are applied to them. A payment recorded in QuickBooks that pays off the bill marks it paid in TruckSide.
  - Stripe payouts land as one bank deposit, with the fee on its own line.
  - Not "real-time" or "instant": it syncs every few minutes, and within seconds when Intuit's webhook is set up.
  - Not "everything": invoice edits or voids made in QuickBooks don't come back, deleting on one side doesn't delete on the other, and inventory items stay in QuickBooks.
  - On Solo Founder, QuickBooks sync is one way (payments and payout deposits go to QuickBooks).
- **Customer schedule updates -- only as they really work.** Built in PR #211 (booking confirmation on every plan; the rest Solo Founder). Hold it back as a headline until that PR is merged and deployed. When you describe it, stay inside these facts:
  - The texts: booking confirmation (text and email) at the deposit; "still on the schedule" every 7-10 days (the company picks) while the start is more than 10 days out; a site-prep checklist 3-7 days before (text and email); a confirmation 1-2 days before with the time and forecast; "On my way" with an ETA when the crew taps it.
  - Sent between 9 AM and 6 PM in the company's time zone, never to a customer who texted STOP. Weekly and bi-weekly maintenance stops don't get them.
  - Weather comes from the US National Weather Service, so the forecast line is US only and left out when there's no forecast (more than 7 days out, no site location). Don't promise "weather alerts" or "rain predictions"; the rain day texts are a separate feature (one tap by the office).
  - The ETA is an estimate from the phone's location and driving time, not live tracking. Don't say "track your crew" or "live map".
  - Not "AI" and not "fully automatic scheduling": the office still sets the date (or a target week); the texts follow it.
- **Google review requests -- only as they really work.** Built on the RightHandyman branch `ccr-fd15399f-v449lm` (every plan). Hold it back as a headline until it's merged and deployed. When you describe it, stay inside these facts:
  - One text per completed job, with the company's own Google review link. 2 hours after completion by default (the company picks 0-72 hours), sent between 9 AM and 6 PM in the company's time zone, in English or Spanish (the company picks one).
  - Off until the owner turns it on and adds the link. Never sent to a customer who texted STOP, and the text ends with the opt-out line. The office can cancel it or send it now from the job page.
  - It asks every customer the same way: no filtering out unhappy customers first, and no discount or reward for a review. Google's review policy forbids both ("review gating" and incentives), so don't offer or imply them.
  - Don't promise results: no "more 5-star reviews", "double your reviews" or "rank higher on Google". It asks; the customer decides.
  - It doesn't read, post or reply to reviews, and it isn't connected to the Google Business Profile: the company pastes its own review link.
- **Receipts for check and cash, and partial payments -- only as they really work.** Built on the TruckSide branch `ccr-994de391-54321m` (every plan). Hold it back until it's merged and deployed (`launch.checkCashReceipts`). When you describe it, stay inside these facts:
  - When the office or the crew app records a check, cash or other payment on a job's bill, the customer gets a receipt by text: the same text a card payment sends ("Payment of $750.00 received -- you're all paid up"), in English or Spanish. Not by email. Never to a customer who replied STOP, and staff can choose not to send it (the app's API option; the screens always send it).
  - Staff can record part of the balance. The receipt then says what's left, the bill page lists the payment, and the rest can be paid by more check or cash entries or by card from the same bill (the Pay button charges what's left).
  - The customer can't choose to pay part online: a card payment is always the whole remaining balance. Don't call it "payment plans", "installments", "financing" or "pay over time", and don't promise automatic reminders for what's left.
  - It's for the job's final bill. Deposits recorded by check or cash send the booking confirmation as before and can't be split.
  - Each partial payment is its own row in the Books export, and with QuickBooks two-way sync (Crew Pro) it's posted as a payment on the bill's QuickBooks invoice.
- **Export your data -- only as it really works.** Built in RightHandyman PR #220 (every plan). Hold it back as a headline until that PR is merged and deployed (`launch.dataExport`). When you describe it, stay inside these facts:
  - The company's **owner** downloads it (Settings › Company › Export your data), any time, on every plan. Admins and crew can't, and TruckSide support can't download it for them.
  - One .zip: spreadsheets (CSV) of customers, properties, leads, jobs, estimates and line items, invoices, payments, expenses, time, price book, team, texts and emails; a complete copy of every record and setting (JSON); every photo, receipt and insurance certificate, and the logo.
  - The customer spreadsheet uses column names most CRMs import, and TruckSide's own importer reads it back. Say "imports into most other CRMs" or "opens in Excel or Google Sheets", not "one-click move to Jobber" or "works with every CRM": we haven't tested each one.
  - Not included: sign-in secrets, link codes and the QuickBooks connection keys. Customer links in old texts stop working once an account is closed.
  - Not "instant": with lots of photos the download takes a few minutes.
- **Emergency call-outs -- only as they really work.** Built in RightHandyman PRs #223 and #224 (Crew Pro). Hold it back as a headline until #224 is merged and deployed (`launch.emergencyCallouts`). When you describe it, stay inside these facts:
  - Two taps on the crew app's Today screen (Emergency, then confirm) by someone who can manage routes: the crew's stops still to do move to the **next workday**, ahead of what's booked there, in the same order (flow D10). Not "reschedules itself", not "picks the best day", not "dispatches the emergency job": the emergency job is booked the usual way.
  - Stops the crew finished or started that day stay where they are. Only that crew moves; other crews keep their day. The office can move several crews, or pick the dates, on the admin site.
  - Each moved customer gets one text in the company's own words (set once in Settings, English or Spanish default), never "due to weather". Customers who replied STOP aren't texted, and the text ends with the opt-out line.
  - It needs signal when tapped: unlike clock-ins, site logs and estimates, it isn't saved on the phone to send later. Don't say it works offline.
  - Crew Pro. Moving a whole day for rain stays Solo Founder; don't say emergency call-outs are on Solo Founder.
- **Rain day and emergency moves don't work offline.** They need signal when tapped; with none, nothing moves, no one is texted, and the app says so (RightHandyman PR #225). Don't say or imply rain days work with no signal. What does: the day's route (saved on the phone) and clock-ins, timers, site logs, photos, change orders, estimates and completed jobs (saved and sent when back in range).
- **Payments into the company's own Stripe account -- only as it really works.** Built in the app (PAY-01, `docs/stripe-connect-design.md` in the app repo). Hold it back entirely (`launch.ownStripeAccount`) until production runs `PAYMENTS_MODE=connect`, after a full run in Stripe test mode and with the new Terms live. When you describe it, stay inside these facts:
  - Customers' payments (deposits, bills, saved cards, pre-pay plans) go straight to the company's own Stripe account, and Stripe pays out to its bank. TruckSide never holds the money.
  - Two ways in, both in Settings › Integrations: connect a Stripe account the company already uses, or set one up with Stripe from TruckSide (Stripe asks for business details, a bank account and an ID check). The company keeps its own Stripe Dashboard.
  - TruckSide's fee: 0.5% of each payment customers make online, on every plan (`kit/data/plans.json`, `onlinePaymentFee`). It comes out of what the company receives, not what the customer pays, and it isn't returned on a refund. Stripe's processing fees are separate and Stripe charges them; don't quote Stripe's rates.
  - The Books export and QuickBooks show Stripe's fee and TruckSide's fee on separate lines.
  - US businesses, paid in US dollars.
  - The company can disconnect at any time; the Stripe account stays theirs. If Stripe pauses payments or payouts, TruckSide emails the owners, but those decisions are Stripe's.
  - Don't say "no fees", "free payments", "instant payouts", "TruckSide pays you", "same-day deposits" or "works with any processor". Don't put the fee in a headline as anything but "0.5%".
- **Texting from the company's own number -- only as it really works.** Built in the app (#178, RightHandyman PR #231). Hold it back entirely (`launch.ownTextingNumber`) until it's deployed with Twilio and a real local and toll-free registration have been approved. Until then, and for any company without its own number, customer texts come from **TruckSide's shared number** with the company name at the start: don't say "from your number" or "your business number" about texting in general. When you describe it, stay inside these facts:
  - Settings › Texting number: a **local** number (the company's area code; needs its EIN) or a **toll-free** one (also needs the EIN, unless the business is a sole proprietorship: Twilio's rule since February 2026). US only.
  - TruckSide buys the number and registers it with the phone carriers in the company's name. The carriers decide; it usually takes a few days and can take a few weeks. Until they approve it, texts keep coming from the shared number. The owner gets a text when it's approved or turned down.
  - Replies to it come straight to that company, and STOP on it stops only that company's texts.
  - Calls to the number ring the company's alert phone (it can turn that off); if nobody answers, callers hear in English and Spanish that the number takes texts. It's not a phone line: no voicemail, no calling out.
  - Not "keep your cell number" or "use your existing number": numbers the company already has aren't supported yet, and a cell number can't move without leaving the phone. Not "instant" or "same day". Don't quote a price until one is set in `kit/data/plans.json`; today it's on every plan.
- **"Plans from $49/month".** The style guide uses this as a formatting example; the real price is $39/month (Solo Founder). Use `pricing-and-plans.md`.
- **App store badges / download links** until the iOS and Android apps are published. The app is "TruckSide", bundle id `com.truckside.app` on both.
- **Unmeasured numbers** ("save 10 hours a week", "recover 30% of quotes"). Only numbers we can show (see product-brief.md, "Proof points").
- **Payment processors other than Stripe.** Payments run through Stripe today.
- **Single-use estimate links.** Links expire with the estimate and can be turned off, but customers reopen them to sign and pay.
- Plan assignments can change: TruckSide staff can move a feature between plans on the admin site (Platform › Plan features). Re-check the plan of any feature you name on the pricing page before launch.

## Texting (TCPA / 10DLC)

- TruckSide's product texts are transactional (estimates, reminders, bills, schedule changes) and end with "Reply STOP to opt out."; STOP is honored immediately.
- The company website's bid request form tells people, under its button, that sending it means agreeing to texts about their request and project (frequency, rates, STOP and HELP), and links the SMS terms; the app keeps the exact words with each lead. Carriers check this when registering a company's own number, so don't change the wording on one side only (app: `packages/i18n` customer `bid.textConsent` and `src/config/smsRegistration.js`).
- The site needs an **SMS terms** page (the style guide footer lists it), and carriers' 10DLC registration expects the privacy policy to say mobile numbers aren't shared or sold for marketing.
- TruckSide's own marketing texts to prospects need separate written consent and must say they're marketing (style guide, "SMS").

## Pages legal will want

Privacy policy, terms of service, SMS terms, and (if using analytics cookies) a cookie notice. None exist in the app repo yet.

## Screenshots and photos

- Real product screens with sample data only; never a real customer's data.
- No photos of a customer's property without written permission; blur house numbers, faces and plates.
- See `../screenshots/INDEX.md` for the two screens that show test stand-ins and must not be used.
