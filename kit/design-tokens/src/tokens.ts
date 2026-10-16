/**
 * Non-color design tokens. Numbers are density-independent: px on the web,
 * dp/pt in React Native.
 */

export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;

export const radius = { sm: 6, md: 10, lg: 14, pill: 999 } as const;

/**
 * Minimum tap target. Larger than the 44/48 platform minimums on purpose:
 * crews use the app with gloves on and wet hands.
 */
export const touchTarget = 52;

export const fontFamily = {
  web: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
} as const;

/** Body text starts at 17: it's read outdoors, often at arm's length. */
export const fontSize = { xs: 13, sm: 15, md: 17, lg: 20, xl: 24, xxl: 30, display: 40 } as const;

export const fontWeight = { regular: '400', medium: '500', semibold: '600', bold: '700' } as const;

export const lineHeight = 1.45;
