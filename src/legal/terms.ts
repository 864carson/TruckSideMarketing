import type { LegalDocument } from './types';
import { detail } from './details';
import { plans, extraSeat, paymentGracePeriodDays, planByKey, dollars, type Plan } from '../lib/plans';
import { launch } from '../config/site';

/**
 * TruckSide's Terms of Service: the text companies accept when they sign up, copied from
 * src/legal/terms.js in the app repo (864carson/RightHandyman, #201). Keep the two the
 * same, version included: change the app's first, then copy it here. Plan prices, seats
 * and the grace period come from kit/data/plans.json, as the app's come from its
 * subscription tiers.
 */
/** 2026-10-24 adds contractors' own texting numbers (#178) to section 8. DRAFT, pending legal review. */
const VERSION = '2026-10-24';
/**
 * The app serves a second version once payments run on each company's own Stripe account
 * (PAYMENTS_MODE=connect, app PAY-01): section 7 brings the Stripe Connected Account
 * Agreement and TruckSide's fee, and section 9 names the Stripe account. This site switches
 * with launch.ownStripeAccount. DRAFT, pending legal review: the date is the app's
 * placeholder until connect mode goes live.
 */
const CONNECT_VERSION = '2026-10-23';
const connect = launch.ownStripeAccount;

const paymentsSection: LegalDocument['sections'][number] = connect
  ? {
      id: "payments",
      heading: "7. Payments from your customers",
      body: [
        "Your customers can pay you through the Service (deposits, invoices, saved cards and pre-pay plans) into your own Stripe account. You connect that account in Settings: one you already have, or one you set up with Stripe from TruckSide. Stripe hosts the card form, so card numbers never reach TruckSide.",
        "Payment processing services for you are provided by Stripe and are subject to the Stripe Connected Account Agreement, which includes the Stripe Terms of Service (together, the \"Stripe Services Agreement\"). By connecting a Stripe account through the Service, you agree to the Stripe Services Agreement, as Stripe may change it from time to time. As a condition of TruckSide enabling payment processing services through Stripe, you agree to give TruckSide accurate and complete information about you and your business, and you authorize TruckSide to share it, and transaction information related to your use of those payment processing services, with Stripe.",
        [
          "You are the seller of every payment your customers make through the Service. The money goes to your Stripe account and Stripe pays it out to your bank. TruckSide never holds it.",
          "TruckSide's fee is 0.5% of each payment your customers make through the Service, on every plan. Stripe takes it from the payment when the payment is made, so it comes out of what you receive, not out of what your customer pays. It is in addition to your TruckSide plan price and to Stripe's own processing fees, which Stripe charges you directly. TruckSide's fee is not returned when you refund a payment.",
          "You are responsible for the amounts you charge, for refunds, disputes and chargebacks with your customers (which you handle in your Stripe Dashboard), and for following the payment card rules and laws that apply to you.",
          "Stripe may ask you for more information, or pause payments or payouts on your account. TruckSide tells you when it learns of it, but decisions about your Stripe account are Stripe's.",
          "You can disconnect your Stripe account at any time. Your customers can't pay you online through the Service until you connect one again. The Stripe account stays yours.",
          "TruckSide is not a bank or a money transmitter."
        ]
      ]
    }
  : {
      id: 'payments',
      heading: '7. Payments from your customers',
      body: [
        'Payments your customers make through the Service (deposits, invoices, saved cards and pre-pay plans) are processed by Stripe. Stripe hosts the card form, so card numbers never reach TruckSide, and Stripe\'s own terms also apply to those payments.',
        [
          'You are responsible for the amounts you charge, for refunds, disputes and chargebacks with your customers, and for following the payment card rules and laws that apply to you.',
          'TruckSide is not a bank or a money transmitter.'
        ]
      ]
    };

function planLine(plan: Plan): string {
  const customers = plan.activeCustomerLimit ? `up to ${plan.activeCustomerLimit} active customers` : 'unlimited customers';
  const seats = `${plan.includedSeats} ${plan.includedSeats === 1 ? 'seat' : 'seats'} included`;
  const price = plan.monthlyPrice ? `${dollars(plan.monthlyPrice)}/month or ${dollars(plan.annualPrice)}/year` : 'free';
  return `${plan.name}: ${price}, ${seats}, ${customers}${plan.extraSeatsAvailable ? '' : ', no extra seats'}.`;
}

export const terms: LegalDocument = {
  key: 'terms',
  title: 'Terms of Service',
  version: connect ? CONNECT_VERSION : VERSION,
  effectiveDate: connect ? CONNECT_VERSION : VERSION,
  intro: [
    `These Terms of Service ("Terms") are an agreement between ${detail('company')} d/b/a TruckSide ("TruckSide", "we", "us") and the business that creates or uses a TruckSide company account ("you"). They cover the TruckSide admin site, the TruckSide crew app, the TruckSide API, and the pages TruckSide shows your customers on your behalf (together, the "Service").`,
    'By creating a company, or by using the Service for one, you agree to these Terms and to the TruckSide Privacy Policy. If you accept for a business, you confirm you have authority to bind it.'
  ],
  sections: [
    {
      id: 'accounts',
      heading: '1. Your account and your team',
      body: [
        'Each company has an owner. The owner can invite other people (admins and crew members) to the company. Everyone signs in with Google, with GitHub, or with a one-time code sent by text or email.',
        [
          'You are responsible for everyone you invite and for everything done under your company account.',
          "Keep sign-in methods secure, remove people who no longer work for you, and tell us promptly if you believe someone has accessed your account without permission.",
          'You must give accurate information about your business and keep it up to date.'
        ]
      ]
    },
    {
      id: 'plans',
      heading: '2. Plans, seats and billing',
      body: [
        'The Service is offered on these plans:',
        plans.map(planLine),
        `Extra seats beyond a plan's included seats are ${dollars(extraSeat.monthlyPrice)}/month (${dollars(extraSeat.annualPrice)}/year) each, on the plans that allow them. You can't invite more people than your seats allow; add seats or move to a larger plan first. A yearly plan is charged up front.`,
        'Paid plans are billed in advance through Stripe and renew automatically each month or year until you cancel. Prices don\'t include taxes, which you pay where they apply. We may change prices with at least 30 days\' notice; a change applies from your next renewal after the notice.',
        `If a renewal payment fails, your plan keeps working for a ${paymentGracePeriodDays}-day grace period while you update your payment method, and we email the owner. If it's still unpaid after that, the paid plan lapses and your company is held to the ${planByKey('free_starter').name} plan's limits. Your data is not deleted because a plan lapses.`,
        'You can cancel at any time from Settings; a paid plan stays active until the end of the period you paid for. Fees already paid are not refunded, except where the law requires.'
      ]
    },
    {
      id: 'roles',
      heading: '3. Roles and permissions',
      body: [
        "What each person can see and do depends on their role. By default, crew members see the prices customers are charged and their job instructions, but not your internal material costs, labor rates or profit margins. On the Crew Pro plan, the owner can change what each role can do.",
        'You decide who gets which role and are responsible for those choices.'
      ]
    },
    {
      id: 'your-data',
      heading: '4. Your data and your customers',
      body: [
        'You own the data you and your team put into the Service, including your customers\' information, photos, estimates and job records ("Your Data"). You give us permission to host, copy, process and display Your Data only as needed to run, secure and support the Service for you, and as described in the Privacy Policy.',
        [
          'You confirm you have the right to enter Your Data, including your customers\' names, addresses, phone numbers and email addresses, and to have the Service contact them for you.',
          'Your estimates, contracts, change orders and invoices are between you and your customers. TruckSide is not a party to them and is not responsible for the work you do, its price or its quality.',
          'You can export your records (for example, your accounting ledger and expenses as CSV or Excel) at any time while your account is open.'
        ]
      ]
    },
    {
      id: 'field-work',
      heading: '5. Field work, 811 locates and safety',
      body: [
        'Digging, trenching and drainage work carry real risks, including striking underground utility lines. You and your crew are solely responsible for contacting your local utility locate service (such as 811), getting a valid locate ticket and waiting for markings before you dig, and for following every safety rule and law that applies to your work.',
        [
          "The Service's 811 markout check and markout photos are a record-keeping aid. They don't confirm that utilities were located or marked correctly, and they don't replace calling 811.",
          'Pre-work site logs record the condition of a property before work starts, with photos stamped with GPS location, time and job. They are a record-keeping aid and don\'t guarantee any outcome in a dispute.',
          'Slope readings, material takeoffs, routes and travel times the Service calculates are estimates. Check them before relying on them.'
        ],
        'TruckSide and ' + detail('company') + ' are not liable for property damage, utility strikes, personal injury, fines or other losses that result from field work, whether or not the Service was used to plan or record it.'
      ]
    },
    {
      id: 'approvals',
      heading: '6. Estimates, change orders and customer approvals',
      body: [
        'The Service can send your customer a private link to view and approve an estimate or a change order. When they approve or decline, we record what they decided, the amount, the time, their IP address and their browser or device. An approved change order is added to the job\'s invoice total.',
        [
          'You confirm that every estimate and change order you send reflects real work and real prices.',
          'You are responsible for deciding whether an approval through the Service is enough for your contract under the laws that apply to you.'
        ]
      ]
    },
    paymentsSection,
    {
      id: 'messages',
      heading: '8. Texts and emails to your customers',
      body: [
        'The Service sends texts and emails for you, such as estimate links, follow-ups, schedule and rain-day updates, change order requests, payment links and receipts. These are messages about the work you do for your customers.',
        [
          'You confirm you have each customer\'s consent to be contacted at the phone numbers and email addresses you enter, as the Telephone Consumer Protection Act (TCPA) and similar laws require.',
          "Don't use the Service to send marketing or promotional messages to people who haven't given you the consent the law requires for them.",
          'When a customer replies STOP (or another standard opt-out word), the Service stops texting them automatically. Their records are kept. Don\'t try to work around an opt-out.',
          'You agree to give us the business information phone carriers require to register your messaging.',
          "If you get a texting number of your own through the Service, we buy it and register it with the phone carriers in your company's name, using the business information you give us, which must be accurate and kept up to date. The carriers decide whether to approve it; until they do, your texts come from TruckSide's shared number.",
          "The number stays on TruckSide's text messaging account while you use it. If you give it up, or your account is closed, we release it and it can't be gotten back. Ask us before then if you want to keep it; whether a number can move to another provider is up to the carriers."
        ]
      ]
    },
    {
      id: 'integrations',
      heading: '9. Integrations',
      body: [
        connect
          ? "If you connect another service, such as QuickBooks Online or your Stripe account, you allow us to send and receive Your Data with it as the integration describes. That service's own terms apply to it, and we aren't responsible for it. You can disconnect an integration at any time."
          : 'If you connect another service, such as QuickBooks Online, you allow us to send and receive Your Data with it as the integration describes. That service\'s own terms apply to it, and we aren\'t responsible for it. You can disconnect an integration at any time.'
      ]
    },
    {
      id: 'support',
      heading: '10. Support access',
      body: [
        'To help you, TruckSide support staff may view your company account. Each support session needs a reason, lasts at most 10 minutes, and is logged where your company\'s owner can see it.'
      ]
    },
    {
      id: 'acceptable-use',
      heading: '11. Acceptable use',
      body: [
        'You agree not to:',
        [
          'use the Service for anything illegal, harmful or fraudulent;',
          'send spam, or texts or emails without the consent the law requires;',
          'upload malicious code, or try to get into accounts or data that aren\'t yours;',
          'disrupt the Service, put an unreasonable load on it, or get around its limits or security;',
          'copy, resell or reverse engineer the Service, except where the law allows.'
        ]
      ]
    },
    {
      id: 'termination',
      heading: '12. Suspension and closing your account',
      body: [
        'We may suspend or close a company account that breaks these Terms or puts the Service, other users or the public at risk. Where we reasonably can, we\'ll tell you first and give you a chance to fix the problem.',
        `You can close your company at any time by contacting us at ${detail('contactEmail')}. Export anything you want to keep first. After a company is closed, we delete its data within ${detail('closedAccountRetention')}, except what the law requires us to keep.`
      ]
    },
    {
      id: 'disclaimers',
      heading: '13. Disclaimers',
      body: [
        'The Service is provided "as is" and "as available". To the fullest extent the law allows, we disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose and non-infringement. We don\'t promise the Service will be uninterrupted or error-free, or that texts and emails will always be delivered.'
      ]
    },
    {
      id: 'liability',
      heading: '14. Limitation of liability',
      body: [
        'To the fullest extent the law allows, TruckSide and ' + detail('company') + ' will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue or data. Our total liability for any claim about the Service is limited to the amount you paid us for the Service in the 12 months before the claim arose.'
      ]
    },
    {
      id: 'indemnity',
      heading: '15. Indemnity',
      body: [
        'You will defend and indemnify TruckSide and ' + detail('company') + ' against claims, losses and costs (including reasonable attorneys\' fees) that come from your field work, your dealings with your customers, Your Data, the messages sent for you, or your breach of these Terms.'
      ]
    },
    {
      id: 'changes',
      heading: '16. Changes to these Terms',
      body: [
        'We may update these Terms. When a change matters, we\'ll tell the owner of each company before it takes effect, and may ask you to accept the new Terms to keep using the Service. The version and date at the top show which Terms are current.'
      ]
    },
    {
      id: 'law',
      heading: '17. Governing law',
      body: [
        `These Terms are governed by the laws of the State of ${detail('governingState')}, without regard to its conflict of laws rules. Any dispute will be heard in the state or federal courts located in ${detail('venue')}, and both of us agree to those courts' jurisdiction.`
      ]
    },
    {
      id: 'contact',
      heading: '18. Contact',
      body: [`${detail('company')} d/b/a TruckSide`, `Email: ${detail('contactEmail')}`, `Mail: ${detail('mailingAddress')}`]
    }
  ]
};
