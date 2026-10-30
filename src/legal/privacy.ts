import type { LegalDocument } from './types';
import { detail } from './details';
import { launch } from '../config/site';

/**
 * TruckSide's Privacy Policy, copied from src/legal/privacy.js in the app repo
 * (864carson/RightHandyman, #201). Keep the two the same, version included: change the
 * app's first, then copy it here.
 */
/** 2026-10-24 added contractors' own texting numbers (#178); 2026-10-25 crew app push notifications (#239); 2026-10-30 adds TruckSide passwords. DRAFT, pending legal review. */
const VERSION = '2026-10-30';
/** The app's version once payments run on each company's own Stripe account (see terms.ts); switches with launch.ownStripeAccount. DRAFT, pending legal review. */
const CONNECT_VERSION = '2026-10-23';
const connect = launch.ownStripeAccount;

export const privacy: LegalDocument = {
  key: 'privacy',
  title: 'Privacy Policy',
  version: connect ? CONNECT_VERSION : VERSION,
  effectiveDate: connect ? CONNECT_VERSION : VERSION,
  intro: [
    `This Privacy Policy explains what information ${detail('company')} d/b/a TruckSide ("TruckSide", "we", "us") collects through the TruckSide website, admin site, crew app, API and the pages we show contractors' customers (the "Service"), how we use it, and who we share it with.`,
    "TruckSide is software for drainage and landscaping contractors. When a contractor uses TruckSide to keep records about their customers, the contractor decides what to collect and how to use it, and we handle that information on the contractor's behalf. If you're a homeowner or other customer of a contractor that uses TruckSide, please contact that contractor about your information; we'll help them respond."
  ],
  sections: [
    {
      id: 'collect',
      heading: '1. Information we collect',
      body: [
        [
          'Account information: your name, email address, mobile number, company name and company ID, and your role. If you sign in with Google or GitHub, we receive your account ID, name, email address and profile picture from them. We don\'t receive your Google or GitHub password. If you set a TruckSide password, we keep only a one-way scrambled form of it (a hash), which can\'t be turned back into the password; nobody at TruckSide can see it.',
          'Customer and property information contractors enter or import: customers\' names, service addresses, phone numbers and email addresses, gate codes, site hazards, job notes, estimates, jobs and schedules.',
          'Photos and location: job site photos taken in the crew app, with the GPS location, the time (UTC), the job and, for slope readings, the phone\'s tilt sensor reading. The crew app asks for permission before it uses the phone\'s location or camera.',
          'Work records: time entries (clock in and out), routes, stop times, expenses and the materials used on jobs.',
          "Payments and accounting: invoice amounts, deposits, payment status and Stripe's references for each payment, and the records kept in step with QuickBooks Online when a contractor connects it. Card numbers are entered on Stripe's page and never reach TruckSide.",
          ...(connect ? ["Stripe account: when a contractor connects a Stripe account to take payments, we keep its Stripe account ID, the business name, whether it can take payments and get payouts, and which details Stripe still needs. The contractor gives their identity, business and bank details to Stripe directly; they don't reach TruckSide."] : []),
          'Messages: the texts and emails sent and received through the Service, with their delivery status, and whether a customer has opted out of texts.',
          "Texting numbers: when a contractor gets a texting number of its own through TruckSide, the business details they give for registering it with phone carriers (the legal business name, EIN, address, website, and a contact person's name, title, email and phone), and where the registration stands. Calls to that number pass through our text messaging provider to the contractor's phone; we don't record them.",
          "Push notifications: if you turn on notifications in the TruckSide crew app, the push token your phone gives us for the app, whether it's an iPhone or an Android phone, and when the app last checked in. We use it only to send you your company's notifications, such as a customer texting back, and delete it when you sign out or the app is removed.",
          'Approvals: when a customer approves or declines an estimate or change order, the decision, the amount, the time, their IP address and their browser or device, and a signature if they drew one.',
          'Technical information: IP addresses, browser and device type, and server logs of requests, which we use to run and secure the Service.'
        ]
      ]
    },
    {
      id: 'cookies',
      heading: '2. Cookies and browser storage',
      body: [
        'The admin site keeps your sign-in in your browser\'s storage, and our pages remember your language choice in a cookie. The crew app keeps your sign-in in your phone\'s secure keychain (iOS) or keystore (Android). We don\'t use advertising cookies, and the admin site, crew app and customer pages don\'t use third-party analytics or tracking.',
        'The TruckSide marketing website doesn\'t set cookies. It counts visits with Plausible Analytics, which doesn\'t use cookies or store personal data: it records the page, the website a visit came from, the country, and the kind of device and browser, and clicks on "Start free", "Log in" and links to other websites.',
        'To see how the Service is used, TruckSide counts page and screen views and a few key actions (such as a bid request sent or an estimate approved) on its own servers. We keep only totals by day: which page, which app, the kind of device, the language, the website a visit came from and the company it was for. We don\'t keep IP addresses, user IDs or anything else that tells people apart for this. To tell a first visit of the day from the rest, the browser or phone remembers the date it last opened the site or app, and nothing else. Browsers that send Do Not Track or Global Privacy Control aren\'t counted.'
      ]
    },
    {
      id: 'use',
      heading: '3. How we use information',
      body: [
        [
          'To run the Service: showing crews their routes, jobs, gate codes and hazard warnings; building estimates, invoices and site reports; and stamping photos with their location and time.',
          'To send messages for contractors: estimate links, follow-ups, schedule and rain-day updates, change order requests, payment links and receipts.',
          'To process payments and keep a contractor\'s books in step with QuickBooks Online when they connect it.',
          'To bill contractors for their TruckSide plan and to tell them about their account, such as a failed payment.',
          'To support, secure and improve the Service, prevent abuse, and meet our legal obligations.'
        ],
        "We don't sell or rent personal information, and we don't share contractors' customer lists with data brokers or advertisers.",
        'We don\'t share or sell mobile phone numbers, or anyone\'s consent to get texts, with third parties or affiliates for their marketing. Text messaging providers get them only to deliver texts.'
      ]
    },
    {
      id: 'share',
      heading: '4. Service providers we share information with',
      body: [
        'We share information only with providers that help us run the Service, and only what they need for that. Which provider handles each job can change; today they include:',
        [
          connect
            ? "Payments: Stripe, for card and bank payments from contractors' customers into each contractor's own Stripe account, and for TruckSide plan billing. We share with Stripe the information about a contractor's business it needs to set up and run their account."
            : 'Payments: Stripe, for card and bank payments from contractors\' customers and for TruckSide plan billing.',
          "Texts: a text messaging provider, such as Twilio, Telnyx, Plivo, Bird or Amazon SNS, to send and receive texts and to connect calls to contractors' own texting numbers. When a contractor gets a texting number of its own, we give the provider the business details phone carriers require to register it, and the provider passes them to the carriers and The Campaign Registry.",
          'Email: an email provider, such as Amazon SES, SendGrid or Resend.',
          "Push notifications: Expo's push service, which delivers notifications to the crew app through Apple and Google. A notification about a customer's text carries the customer's name and the text.",
          'Maps and routes: a mapping provider, such as Google Maps Platform, Mapbox, the U.S. Census Bureau geocoder or OpenRouteService, to place addresses on the map and work out routes and travel times.',
          'Photo storage: Amazon S3 or a compatible storage service.',
          'Sign-in: Google and GitHub, when you choose to sign in with them.',
          'Accounting: QuickBooks Online (Intuit), only when a contractor connects it.',
          'Website analytics: Plausible Analytics, for counts of visits to the TruckSide marketing website.'
        ],
        "We may also share information when the law requires it, to protect people's safety or our rights, or as part of a merger, acquisition or sale of our business, in which case this Policy continues to apply to it."
      ]
    },
    {
      id: 'security',
      heading: '5. How we protect information',
      body: [
        [
          "Each company's records are kept separate from every other company's, and people only see what their role allows.",
          'Information travels over encrypted (HTTPS) connections.',
          "TruckSide support staff can view a company's account only in a session that has a reason and lasts at most 10 minutes, and every session is logged where the company's owner can see it.",
          'Payment card details are handled by Stripe and never stored by TruckSide.'
        ],
        'No system is perfectly secure. If we learn of a breach that affects your information, we will tell you as the law requires.'
      ]
    },
    {
      id: 'retention',
      heading: '6. Keeping and deleting information',
      body: [
        `We keep a company's information while its account is open. Contractors can delete customers, jobs and other records in the Service at any time, and can export their records (for example, the accounting ledger and expenses as CSV or Excel). After a company is closed, we delete its information within ${detail('closedAccountRetention')}, except records the law requires us to keep, such as billing and tax records. Copies in backups are removed as the backups expire.`
      ]
    },
    {
      id: 'choices',
      heading: '7. Your choices and rights',
      body: [
        [
          'Texts: reply STOP to any text from the Service to stop getting texts sent through TruckSide, and START to get them again. The TruckSide SMS terms have the details.',
          'Contractors and their teams can see and correct their own account information in the Service.',
          "Customers of a contractor: ask the contractor to see, correct or delete your information. If you contact us instead, we'll pass your request to them.",
          `Depending on where you live, you may have rights to access, correct, delete or get a copy of your personal information. To use them, email ${detail('contactEmail')}. We won't treat you differently for using them.`
        ]
      ]
    },
    {
      id: 'children',
      heading: '8. Children',
      body: ['The Service is for businesses and is not meant for children under 16. We don\'t knowingly collect information from them.']
    },
    {
      id: 'changes',
      heading: '9. Changes to this Policy',
      body: [
        "We may update this Policy. When a change matters, we'll tell the owner of each company before it takes effect. The version and date at the top show which Policy is current."
      ]
    },
    {
      id: 'contact',
      heading: '10. Contact',
      body: [`${detail('company')} d/b/a TruckSide`, `Email: ${detail('contactEmail')}`, `Mail: ${detail('mailingAddress')}`]
    }
  ]
};
