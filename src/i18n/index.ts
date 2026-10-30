/**
 * English and Spanish. English is the default, at the root; Spanish pages live under /es
 * with Spanish slugs. Only the pages in `pagePairs` have a Spanish version so far; every
 * other link from a Spanish page goes to the English page and says so.
 *
 * Spanish copy uses "usted" and the app's own words (packages/i18n in the app repo):
 * cotización, cuadrilla, lista de precios, puestos, Configuración › Plan y facturación.
 * Plan names (Free Starter, Solo Founder, Crew Pro) are product names and stay in English.
 */
export type Lang = 'en' | 'es';

export const langs: Lang[] = ['en', 'es'];

/** English path and its Spanish version. Add a row when a page is translated. */
const pagePairs: { en: string; es: string }[] = [
  { en: '/', es: '/es' },
  { en: '/pricing', es: '/es/precios' },
  { en: '/features', es: '/es/funciones' },
  { en: '/features/estimates', es: '/es/funciones/cotizaciones' },
  { en: '/features/payments', es: '/es/funciones/pagos' },
  { en: '/features/scheduling', es: '/es/funciones/agenda' },
  { en: '/features/crew-app', es: '/es/funciones/app-de-la-cuadrilla' },
  { en: '/features/reports', es: '/es/funciones/reportes' },
  { en: '/features/all', es: '/es/funciones/todas' },
  { en: '/resources', es: '/es/recursos' },
  { en: '/resources/calculators', es: '/es/recursos/calculadoras' },
  { en: '/resources/calculators/french-drain', es: '/es/recursos/calculadoras/drenaje-frances' },
  { en: '/resources/calculators/slope', es: '/es/recursos/calculadoras/pendiente' },
  { en: '/resources/calculators/markup', es: '/es/recursos/calculadoras/margen' },
  { en: '/switch', es: '/es/cambiarse' },
  { en: '/landscaping', es: '/es/jardineria' },
  { en: '/hardscape', es: '/es/paisajismo-duro' },
  { en: '/irrigation', es: '/es/riego' },
  { en: '/customers', es: '/es/clientes' },
  { en: '/legal/privacy', es: '/es/legal/privacidad' },
  { en: '/legal/terms', es: '/es/legal/terminos' },
  { en: '/legal/sms-terms', es: '/es/legal/terminos-sms' },
];

/** "/pricing/" and "/pricing" are the same page. */
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

export const langFromPath = (path: string): Lang => {
  const p = normalizePath(path);
  return p === '/es' || p.startsWith('/es/') ? 'es' : 'en';
};

/** The same page in each language, or null when the page is in one language only. */
export function pageInEachLang(path: string): Record<Lang, string> | null {
  const p = normalizePath(path);
  return pagePairs.find((pair) => pair.en === p || pair.es === p) ?? null;
}

/** An English path's Spanish version, if there is one. */
export const spanishPath = (enPath: string) => pagePairs.find((pair) => pair.en === enPath)?.es;

export const ui = {
  en: {
    langName: 'English',
    skipLink: 'Skip to content',
    defaultTitle: 'TruckSide: drainage contractor software for estimates, payments and crews',
    ogLocale: 'en_US',
    navLabel: 'Main',
    menu: 'Menu',
    navFeatures: 'Features',
    navByTrade: 'By trade',
    logIn: 'Log in',
    startFree: 'Start free',
    switchTo: 'Español',
    switchToLabel: 'Ver esta página en español',
    footerTagline: 'Bid it before you leave the driveway, and get paid the day you finish.',
    footerProduct: 'Product',
    footerCompany: 'Company',
    footerSupport: 'Support',
    footerHelp: 'Help and guides',
    footerMadeBy: 'TruckSide is a product of Carson Labs.',
    finalCtaTitle: 'Send your next bid from the driveway',
    finalCtaLead: 'Free Starter is $0 a month. Sign up with Google or GitHub and send your first estimate today.',
    comparePlans: 'Compare plans',
    proofTitle: 'TruckSide by the numbers',
    proof: [
      { value: '1 tap', label: 'to text a quote, with the link to approve and pay.' },
      { value: '4 taps', label: 'for your customer to sign and pay the deposit.' },
      { value: '3 taps', label: 'to move a rain day and text every customer on the route.' },
    ],
    plans: {
      recommended: 'Recommended',
      perMonth: '/month',
      yearly: (price: string) => `or ${price}/year billed yearly (2 months free)`,
      freeForever: 'Free, for as long as you like',
      customerLimit: (n: number) => `Up to ${n} active customers`,
      unlimitedCustomers: 'Unlimited customers',
      seats: (n: number) => (n === 1 ? '1 seat included' : `${n} seats included`),
      extraSeats: (price: string) => `, more at ${price}/month each`,
      everythingIn: (plan: string) => `Everything in ${plan}, plus:`,
      includes: 'Includes:',
    },
  },
  es: {
    langName: 'Español',
    skipLink: 'Saltar al contenido',
    defaultTitle: 'TruckSide: software para contratistas de drenaje y jardinería',
    ogLocale: 'es_US',
    navLabel: 'Principal',
    menu: 'Menú',
    navFeatures: 'Funciones',
    navByTrade: 'Por oficio',
    logIn: 'Iniciar sesión',
    startFree: 'Empiece gratis',
    switchTo: 'English',
    switchToLabel: 'View this page in English',
    footerTagline: 'Cotice antes de salir de la entrada y cobre el día que termina.',
    footerProduct: 'Producto',
    footerCompany: 'Empresa',
    footerSupport: 'Ayuda',
    footerHelp: 'Ayuda y guías',
    footerMadeBy: 'TruckSide es un producto de Carson Labs.',
    finalCtaTitle: 'Envíe su próxima cotización desde la entrada',
    finalCtaLead: 'Free Starter cuesta $0 al mes. Regístrese con Google o GitHub y envíe su primera cotización hoy.',
    comparePlans: 'Compare los planes',
    proofTitle: 'TruckSide en números',
    proof: [
      { value: '1 toque', label: 'para enviar una cotización por mensaje, con el enlace para aprobar y pagar.' },
      { value: '4 toques', label: 'para que su cliente firme y pague el depósito.' },
      { value: '3 toques', label: 'para mover un día de lluvia y avisar por mensaje a cada cliente de la ruta.' },
    ],
    plans: {
      recommended: 'Recomendado',
      perMonth: '/mes',
      yearly: (price: string) => `o ${price}/año con pago anual (2 meses gratis)`,
      freeForever: 'Gratis, por el tiempo que quiera',
      customerLimit: (n: number) => `Hasta ${n} clientes activos`,
      unlimitedCustomers: 'Clientes ilimitados',
      seats: (n: number) => (n === 1 ? '1 puesto incluido' : `${n} puestos incluidos`),
      extraSeats: (price: string) => `, más a ${price}/mes cada uno`,
      everythingIn: (plan: string) => `Todo lo de ${plan}, más:`,
      includes: 'Incluye:',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/**
 * A nav link in the page's language: the Spanish page when there is one, else the English
 * page with hreflang="en" (the Spanish footer says which pages are in Spanish).
 */
export function localizeLink(link: { href: string; label: string; es?: string }, lang: Lang) {
  if (lang === 'en') return { href: link.href, label: link.label };
  const es = spanishPath(link.href);
  return es ? { href: es, label: link.es ?? link.label } : { href: link.href, label: link.es ?? link.label, hreflang: 'en' as const };
}
