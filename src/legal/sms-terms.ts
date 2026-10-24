import type { LegalDocument } from './types';
import { detail } from './details';

/**
 * DrainBid's SMS terms: who texts through DrainBid, what the texts are, and how STOP
 * works. Phone carriers' 10DLC registration reads this page. It describes what the app
 * (864carson/RightHandyman) does today: src/controllers/messagingController.js for the
 * opt-out keywords and the shared sending number, src/services/memberSignIn.js and
 * memberInvites.js for the texts to a contractor's team, src/routes/publicLead.js for
 * bid request alerts. Update it when those change, and bump `version`.
 * kit/brief/claims-and-compliance.md, "Texting (TCPA / 10DLC)".
 */
const VERSION = '2026-10-20';

export const smsTerms: LegalDocument = {
  key: 'sms-terms',
  title: 'SMS terms',
  version: VERSION,
  effectiveDate: VERSION,
  intro: [
    `These SMS terms cover the text messages sent through DrainBid, the software ${detail('company')} d/b/a DrainBid ("DrainBid", "we", "us") makes for drainage and landscaping contractors. They sit alongside the DrainBid Terms of Service and Privacy Policy.`,
  ],
  sections: [
    {
      id: 'who',
      heading: '1. Who sends the texts',
      body: [
        [
          "Contractors text their customers through DrainBid. Those texts come from DrainBid's number and name the contractor near the start.",
          "DrainBid texts the people on a contractor's team: invitations to join the company and one-time sign-in codes.",
          "DrainBid texts a contractor's notification number when a customer sends a bid request from the contractor's website.",
        ],
      ],
    },
    {
      id: 'what',
      heading: '2. What the texts are',
      body: [
        'Texts sent through DrainBid are about work you asked for or a team you belong to: estimate links and follow-ups, schedule and rain-day updates, change order requests, payment links and receipts, a request to review the contractor when the work is done, invitations and sign-in codes. They are transactional: they don\'t advertise anything.',
        'Customer texts end with "Reply STOP to opt out." Texts come in English or Spanish, whichever the contractor set for you.',
      ],
    },
    {
      id: 'consent',
      heading: '3. How you agree to get them',
      body: [
        "You get texts from a contractor because you gave them your mobile number for the work. Contractors confirm, under the DrainBid Terms of Service, that they have your consent to text you at the numbers they enter. You get team texts because a contractor added your number to their company.",
        'Message frequency varies with your job. Message and data rates may apply.',
      ],
    },
    {
      id: 'stop',
      heading: '4. Stopping texts',
      body: [
        [
          'Reply STOP to any text to stop getting texts. STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT, OPTOUT and REVOKE work too.',
          'STOP takes effect immediately. Contractors can\'t override it.',
          'DrainBid sends texts for many contractors from the same number, so STOP stops texts from every contractor that has your number in DrainBid.',
          'Reply START or UNSTOP to get texts again.',
          'People on a contractor\'s team can sign in with Google, GitHub or an emailed code instead of a texted one.',
        ],
        "Stopping texts doesn't delete your records with the contractor. To have those changed or deleted, ask the contractor (see the Privacy Policy).",
      ],
    },
    {
      id: 'help',
      heading: '5. Help',
      body: [
        `For help with a text about your work, contact the contractor named in it. For anything else, email ${detail('contactEmail')}.`,
      ],
    },
    {
      id: 'marketing',
      heading: '6. Marketing texts from DrainBid',
      body: [
        "DrainBid texts a contractor about DrainBid itself only if they've given separate written consent to get marketing texts from us. Each of those texts says it's marketing and how to stop. Agreeing to them is never a condition of buying anything, and you can reply STOP at any time.",
      ],
    },
    {
      id: 'privacy',
      heading: '7. Your number',
      body: [
        "We don't share or sell mobile phone numbers, or anyone's consent to get texts, with third parties or affiliates for their marketing. Text messaging providers get them only to deliver texts. The Privacy Policy explains the rest.",
      ],
    },
    {
      id: 'delivery',
      heading: '8. Delivery',
      body: [
        'Phone carriers deliver texts, and neither DrainBid nor the carriers are liable for texts that arrive late or not at all.',
      ],
    },
    {
      id: 'changes',
      heading: '9. Changes to these terms',
      body: ['We may update these terms. The version and date at the top show which terms are current.'],
    },
    {
      id: 'contact',
      heading: '10. Contact',
      body: [`${detail('company')} d/b/a DrainBid`, `Email: ${detail('contactEmail')}`, `Mail: ${detail('mailingAddress')}`],
    },
  ],
};
