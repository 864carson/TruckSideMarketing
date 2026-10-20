/**
 * Site-wide settings: links into the app, navigation and launch switches.
 * Facts (prices, features) come from kit/data via src/lib/plans.ts, never from here.
 */

// The admin site's domain isn't decided yet (kit/brief/site-plan-and-app-links.md).
const appUrl = (import.meta.env.PUBLIC_APP_URL ?? 'https://admin.drainbid.com').replace(/\/$/, '');

export const links = {
  /** Self-serve sign-up; every account starts on Free Starter. */
  signup: `${appUrl}/signup`,
  login: `${appUrl}/`,
};

/**
 * Plausible (cookieless, so no cookie banner). Off until PUBLIC_PLAUSIBLE_SCRIPT_URL is set
 * to the site's script from Plausible (Site settings › Site installation). See README, "Analytics".
 */
export const analytics = {
  plausibleScriptUrl: (import.meta.env.PUBLIC_PLAUSIBLE_SCRIPT_URL as string | undefined) || undefined,
};

/**
 * Features that are built but not ready to headline (kit/brief/claims-and-compliance.md).
 * While a switch is false, its blocks are left off the pages and its rows off the pricing
 * and feature lists. Flip one only when the condition next to it is met.
 */
export const launch = {
  /** Crew Pro, PR #209: flip once deployed and run against a real QuickBooks sandbox company. */
  quickbooksTwoWay: false,
  /** PR #211: flip once merged and deployed. */
  customerScheduleUpdates: false,
  /** No customer quotes yet: keep the Customers page out of the nav until there are real ones. */
  customerStories: false,
  /** iOS and Android apps: no store badges until both are published. */
  appStoreBadges: false,
};

/** Plan-feature keys (kit/data/plan-features.json) held back by the switches above. */
export const heldBackFeatureKeys = new Set<string>([
  ...(launch.quickbooksTwoWay ? [] : ['quickbooks_net_sync']),
  ...(launch.customerScheduleUpdates ? [] : ['customer_schedule_updates']),
]);

export const featurePages = [
  { href: '/features/estimates', label: 'Estimates' },
  { href: '/features/payments', label: 'Payments' },
  { href: '/features/scheduling', label: 'Scheduling and crews' },
  { href: '/features/crew-app', label: 'Crew app' },
  { href: '/features/reports', label: 'Reports' },
];

export const mainNav = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  ...(launch.customerStories ? [{ href: '/customers', label: 'Customers' }] : []),
  { href: '/resources', label: 'Resources' },
];

export const footerNav = {
  product: [...featurePages, { href: '/features/all', label: 'Every feature' }, { href: '/pricing', label: 'Pricing' }],
  company: [
    ...(launch.customerStories ? [{ href: '/customers', label: 'Customers' }] : []),
    { href: '/resources', label: 'Resources' },
    { href: '/switch', label: 'Switch from Jobber or Yardbook' },
  ],
  legal: [
    { href: '/legal/privacy', label: 'Privacy' },
    { href: '/legal/terms', label: 'Terms' },
    { href: '/legal/sms-terms', label: 'SMS terms' },
  ],
};
