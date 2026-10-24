/** A paragraph (string) or a bullet list (array of strings). */
export type Block = string | string[];

export interface LegalSection {
  id: string;
  heading: string;
  body: Block[];
}

/** One legal document, in the same shape as the app's src/legal documents. */
export interface LegalDocument {
  key: 'terms' | 'privacy' | 'sms-terms';
  title: string;
  /** Bumped (to the date) whenever the text changes in substance. */
  version: string;
  effectiveDate: string;
  intro: Block[];
  sections: LegalSection[];
}
