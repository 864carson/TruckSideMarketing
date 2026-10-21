/**
 * The legal pages: Terms and Privacy Policy as the app publishes them (#201), and the
 * SMS terms, which only the marketing site has. src/pages/legal/*.astro render them with
 * components/LegalDocument.astro.
 */
export { terms } from './terms';
export { privacy } from './privacy';
export { smsTerms } from './sms-terms';
export { legalDraft } from './details';
export type { LegalDocument, Block } from './types';

/** The legal pages, for the "other documents" links under each one. */
export const legalPages = [
  { key: 'privacy', href: '/legal/privacy', title: 'Privacy Policy' },
  { key: 'terms', href: '/legal/terms', title: 'Terms of Service' },
  { key: 'sms-terms', href: '/legal/sms-terms', title: 'SMS terms' },
] as const;
