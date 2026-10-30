/**
 * Site-wide settings: links into the app, navigation and launch switches.
 * Facts (prices, features) come from kit/data via src/lib/plans.ts, never from here.
 */

// The admin site's domain isn't decided yet (kit/brief/site-plan-and-app-links.md).
const appUrl = (import.meta.env.PUBLIC_APP_URL ?? 'https://admin.truckside.com').replace(/\/$/, '');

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
  /** Every plan, RightHandyman branch ccr-fd15399f-v449lm: flip once merged and deployed. */
  googleReviewRequests: false,
  /** Export your data (owner, every plan): flip once the app's export PR is merged and deployed. */
  dataExport: false,
  /** Emergency call-outs (Crew Pro), RightHandyman PRs #223 and #224: flip once #224 is merged and deployed. */
  emergencyCallouts: true,
  /** No customer quotes yet: keep the Customers page out of the nav until there are real ones. */
  customerStories: false,
  /** iOS and Android apps: no store badges until both are published. */
  appStoreBadges: false,
  /**
   * Payments into each company's own Stripe account, with TruckSide's 0.5% fee (app PAY-01):
   * flip once production runs PAYMENTS_MODE=connect, after a full Stripe test-mode run, with
   * the new Terms live. Also switches the Terms and Privacy Policy (src/legal) to their
   * connect versions, as the app does.
   */
  ownStripeAccount: false,
  /**
   * A texting number of the company's own, local or toll-free, every plan (app #178,
   * RightHandyman PR #231): flip once it's merged and deployed with Twilio, after a real local
   * and toll-free registration have been approved.
   */
  ownTextingNumber: false,
  /**
   * Check and cash payments text the customer a receipt, and staff can record part of the
   * balance (TruckSide branch ccr-994de391-54321m): flip once it's merged and deployed.
   */
  checkCashReceipts: false,
  /**
   * Company websites (TruckSide #290 and #292): each company's own address
   * (`<company-id>.<customer domain>`) showing the services it chose in Settings › Website, in
   * English and Spanish. Flip once both are merged and deployed with the customer domain live.
   */
  customerSite: false,
};

/** Feature ids (kit/data/features.json) held back by the switches above, for features every plan has. */
export const heldBackFeatureIds = new Set<string>([
  ...(launch.dataExport ? [] : ['F135']),
  ...(launch.ownStripeAccount ? [] : ['F138']),
  ...(launch.ownTextingNumber ? [] : ['F139']),
  ...(launch.customerSite ? [] : ['F159']),
]);

/**
 * Features whose new wording in kit/data/features.json is held back by the switches above:
 * the wording the deployed app matches, shown until the switch flips.
 */
export const heldBackWording: Record<string, { en: string; es: string }> = {
  ...(launch.checkCashReceipts
    ? {}
    : { F103: { en: 'See invoice, record check/cash payment, resend link.', es: 'Vea la factura, registre un pago en cheque o efectivo y reenvíe el enlace.' } }),
  ...(launch.customerSite
    ? {}
    : {
        F018: {
          en: "A branded public site with a 'Request a bid' form; spam-protected, files a lead and texts the company's alert phone.",
          es: "Un sitio público con su marca y un formulario 'Pedir cotización'; protegido contra spam, registra un prospecto y avisa por mensaje al teléfono de la empresa.",
        },
      }),
};

/** Plan-feature keys (kit/data/plan-features.json) held back by the switches above. */
export const heldBackFeatureKeys = new Set<string>([
  ...(launch.quickbooksTwoWay ? [] : ['quickbooks_net_sync']),
  ...(launch.customerScheduleUpdates ? [] : ['customer_schedule_updates']),
  ...(launch.googleReviewRequests ? [] : ['google_review_requests']),
  ...(launch.emergencyCallouts ? [] : ['emergency_callouts']),
]);

/** Links take an `es` label for Spanish pages (see src/i18n). */
type NavLink = { href: string; label: string; es?: string };

export const featurePages: NavLink[] = [
  { href: '/features/estimates', label: 'Estimates', es: 'Cotizaciones' },
  { href: '/features/payments', label: 'Payments', es: 'Pagos' },
  { href: '/features/scheduling', label: 'Scheduling and crews', es: 'Agenda y cuadrillas' },
  { href: '/features/crew-app', label: 'Crew app', es: 'App de la cuadrilla' },
  { href: '/features/reports', label: 'Reports', es: 'Reportes' },
];

/** A trade page, with the one-line summary its card shows (components/TradeCards.astro). */
type TradePage = NavLink & { summary: string; summaryEs: string };

/**
 * Pages for each trade: the header's Features menu, the trade cards on the home page and the
 * Features overview, and the footer.
 */
export const tradePages: TradePage[] = [
  {
    href: '/landscaping',
    label: 'Landscaping',
    es: 'Jardinería',
    summary: 'Mowing priced by lawn size, seasons on weekly stops, calculators for beds and sod, and pre-pay seasons.',
    summaryEs: 'Corte de pasto según el tamaño del césped, temporadas en paradas semanales, calculadoras para jardineras y pasto, y temporadas prepagadas.',
  },
  {
    href: '/hardscape',
    label: 'Hardscape',
    es: 'Paisajismo duro',
    summary: 'Pavers, base, sand, wall block and caps from your measurements, and progress billing.',
    summaryEs: 'Adoquines, base, arena, bloques y remates con sus medidas, y cobro por avance.',
  },
  {
    href: '/irrigation',
    label: 'Irrigation',
    es: 'Riego',
    summary: 'The sprinkler zone template, irrigation parts in your price book, and small repairs that pay.',
    summaryEs: 'La plantilla de zona de riego, piezas de riego en su lista de precios y reparaciones chicas que sí pagan.',
  },
];

export const mainNav: NavLink[] = [
  { href: '/features', label: 'Features', es: 'Funciones' },
  { href: '/pricing', label: 'Pricing', es: 'Precios' },
  ...(launch.customerStories ? [{ href: '/customers', label: 'Customers', es: 'Clientes' }] : []),
  { href: '/resources', label: 'Resources', es: 'Recursos' },
];

export const footerNav = {
  product: [
    ...featurePages,
    { href: '/features/all', label: 'Every feature', es: 'Todas las funciones' },
    ...tradePages,
    { href: '/pricing', label: 'Pricing', es: 'Precios' },
  ],
  company: [
    ...(launch.customerStories ? [{ href: '/customers', label: 'Customers', es: 'Clientes' }] : []),
    { href: '/resources', label: 'Resources', es: 'Recursos' },
    { href: '/resources/calculators', label: 'Drainage calculators', es: 'Calculadoras de drenaje' },
    { href: '/switch', label: 'Switch from Jobber or Yardbook', es: 'Cámbiese desde Jobber o Yardbook' },
  ],
  legal: [
    { href: '/legal/privacy', label: 'Privacy', es: 'Privacidad' },
    { href: '/legal/terms', label: 'Terms', es: 'Términos' },
    { href: '/legal/sms-terms', label: 'SMS terms', es: 'Términos de SMS' },
  ],
};
