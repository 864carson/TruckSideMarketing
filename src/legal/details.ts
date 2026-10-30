/**
 * The facts the legal pages fill in: who TruckSide is, how to reach it, and the
 * governing law. Mirrors src/legal/details.js in the app repo (864carson/RightHandyman);
 * fill them in there and here together.
 *
 * A value left null shows on the pages as a marked placeholder ("[TBD: ...]"). While any
 * is missing, the pages say they're a draft, carry noindex, and stay out of the sitemap
 * (astro.config.mjs). Filling in the last one publishes them.
 */
export const LEGAL_DETAILS = {
  company: 'Carson Software Labs LLC',
  product: 'TruckSide',
  /** e.g. "legal@truckside.com" */
  contactEmail: null as string | null,
  /** Street address for legal notices. */
  mailingAddress: null as string | null,
  /** The state whose law governs the Terms, e.g. "South Carolina". */
  governingState: null as string | null,
  /** Where disputes are heard, e.g. "Greenville County, South Carolina". */
  venue: null as string | null,
  /** How long a closed company's data is kept before it's deleted, e.g. "90 days". */
  closedAccountRetention: null as string | null,
};

const LABELS = {
  contactEmail: 'contact email',
  mailingAddress: 'mailing address',
  governingState: 'governing-law state',
  venue: 'court venue',
  closedAccountRetention: 'retention period after closing',
};

type DetailKey = keyof typeof LEGAL_DETAILS;

/** A detail's value, or its placeholder while it's not filled in. */
export const detail = (key: DetailKey): string =>
  LEGAL_DETAILS[key] || `[TBD: ${LABELS[key as keyof typeof LABELS] ?? key}]`;

/** The details still to be filled in. */
export const missingDetails = (): string[] =>
  (Object.keys(LABELS) as DetailKey[]).filter((key) => !LEGAL_DETAILS[key]);

/** True while any detail is missing: the pages are drafts, noindex and out of the sitemap. */
export const legalDraft = missingDetails().length > 0;
