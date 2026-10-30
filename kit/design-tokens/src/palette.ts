/**
 * The TruckSide brand palette: the raw colors, named for what they are.
 * Apps never use these directly -- they use the semantic roles in
 * themes.ts, so "what is a primary button" is decided in one place.
 */
export const brand = {
  /** Tennessee (UT) Orange: the safety/action color -- CTAs, urgent alerts, 'Send Bid'. */
  utOrange: '#FF8200',
  /** Main dark surface and dark text color. */
  darkSlate: '#1C242B',
  /** Deepest dark background (dark mode page background, app chrome). */
  nightSlate: '#121826',
  /** Main light background. High readability in direct sunlight. */
  offWhite: '#F4F6F8',
  /** Soft success badge background: 'Job Approved', 'Paid'. */
  emeraldMint: '#D1FAD1',
  /** Quiet system/pending tags: 'Draft', 'In Progress'. */
  deepPurple: '#4C1D95'
} as const;

/**
 * Supporting shades derived from the brand colors. Each exists to keep a
 * pairing readable (WCAG AA) where the brand color alone can't be -- e.g.
 * orange is too light to be text on a light background, so links use
 * orangeText instead. test/theme.test.ts enforces every pairing.
 */
export const shades = {
  orangeHover: '#E67500',
  orangePressed: '#DB6F00',
  /** Orange dark enough to be text/links on light backgrounds. */
  orangeText: '#9A4A00',
  orangeTint: '#FFE4C2',
  orangeTintText: '#7A3A00',
  mintText: '#14532D',
  purpleTint: '#EDE9FE',
  slate700: '#2A333C',
  slate600: '#3A4550',
  slate500: '#5B6470',
  slate300: '#9AA4AF',
  slate200: '#D5DAE0',
  slate100: '#E9ECEF',
  white: '#FFFFFF',
  /** Destructive actions (delete, void). Kept distinct from orange so "urgent" never reads as "error". */
  danger: '#B42318',
  dangerLight: '#F87171',
  dangerTint: '#FEE4E2'
} as const;
