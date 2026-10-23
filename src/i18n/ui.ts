/**
 * The site's shared text (header, footer, buttons, plan cards) in English and Spanish.
 * Pages write their own copy; components take `lang` and read their words here.
 *
 * Spanish follows the app's own Spanish (packages/i18n in the app repo): "usted", "cotización"
 * for estimate, "depósito", "equipo" for crew, "Configuración" for Settings. Plan names are
 * product names and stay in English. Only Home and Pricing have Spanish pages so far; links
 * from them to English-only pages say so.
 */
import { links, mainNav } from '../config/site';

export type Lang = 'en' | 'es';

/** Pages that exist in both languages: English path -> Spanish path. */
export const translatedPages: Record<string, string> = {
  '/': '/es/',
  '/pricing': '/es/precios',
};

const trim = (path: string) => (path !== '/' ? path.replace(/\/$/, '') : path);

/** The same page in the other language, or null when there isn't one. */
export function alternatePath(path: string): { lang: Lang; href: string } | null {
  const p = trim(path);
  if (translatedPages[p]) return { lang: 'es', href: translatedPages[p] };
  const english = Object.entries(translatedPages).find(([, es]) => trim(es) === p);
  return english ? { lang: 'en', href: english[0] } : null;
}

export const langOf = (path: string): Lang => (path === '/es' || path.startsWith('/es/') ? 'es' : 'en');

const text = {
  en: {
    skipToContent: 'Skip to content',
    logIn: 'Log in',
    startFree: 'Start free',
    menu: 'Menu',
    otherLanguage: 'Español',
    otherLanguageLabel: 'Ver esta página en español',
    footerTagline: 'Bid it before you leave the driveway, and get paid the day you finish.',
    product: 'Product',
    company: 'Company',
    support: 'Support',
    helpAndGuides: 'Help and guides',
    finalCtaTitle: 'Send your next bid from the driveway',
    finalCtaLead: 'Free Starter is $0 a month. Sign up with Google or GitHub and send your first estimate today.',
    comparePlans: 'Compare plans',
    recommended: 'Recommended',
    perMonth: '/month',
    yearly: (price: string) => `or ${price}/year billed yearly (2 months free)`,
    freeForever: 'Free, for as long as you like',
    customersUpTo: (n: number) => `Up to ${n} active customers`,
    customersUnlimited: 'Unlimited customers',
    seatsIncluded: (n: number) => `${n} ${n === 1 ? 'seat' : 'seats'} included`,
    moreSeats: (price: string) => `, more at ${price}/month each`,
    includes: 'Includes:',
    everythingIn: (plan: string) => `Everything in ${plan}, plus:`,
    proofTitle: 'DrainBid by the numbers',
    proof: [
      { value: '1 tap', label: 'to text a quote, with the link to approve and pay.' },
      { value: '4 taps', label: 'for your customer to sign and pay the deposit.' },
      { value: '3 taps', label: 'to move a rain day and text every customer on the route.' },
    ],
  },
  es: {
    skipToContent: 'Ir al contenido',
    logIn: 'Iniciar sesión',
    startFree: 'Empiece gratis',
    menu: 'Menú',
    otherLanguage: 'English',
    otherLanguageLabel: 'View this page in English',
    footerTagline: 'Cotice antes de salir de la entrada, y cobre el día que termina.',
    product: 'Producto',
    company: 'Empresa',
    support: 'Ayuda',
    helpAndGuides: 'Ayuda y guías (en inglés)',
    finalCtaTitle: 'Envíe su próxima cotización desde la entrada',
    finalCtaLead: 'Free Starter cuesta $0 al mes. Regístrese con Google o GitHub y envíe su primera cotización hoy.',
    comparePlans: 'Comparar planes',
    recommended: 'Recomendado',
    perMonth: '/mes',
    yearly: (price: string) => `o ${price}/año con pago anual (2 meses gratis)`,
    freeForever: 'Gratis, todo el tiempo que quiera',
    customersUpTo: (n: number) => `Hasta ${n} clientes activos`,
    customersUnlimited: 'Clientes ilimitados',
    seatsIncluded: (n: number) => `${n} ${n === 1 ? 'usuario incluido' : 'usuarios incluidos'}`,
    moreSeats: (price: string) => `, más por ${price}/mes cada uno`,
    includes: 'Incluye:',
    everythingIn: (plan: string) => `Todo lo de ${plan}, más:`,
    proofTitle: 'DrainBid en números',
    proof: [
      { value: '1 toque', label: 'para enviar una cotización por texto, con el enlace para aprobar y pagar.' },
      { value: '4 toques', label: 'para que su cliente firme y pague el depósito.' },
      { value: '3 toques', label: 'para mover un día de lluvia y avisar por texto a cada cliente de la ruta.' },
    ],
  },
} as const;

export const t = (lang: Lang) => text[lang];

type Link = { href: string; label: string };

/** The main navigation in a language. Spanish links to English-only pages say so. */
export function mainNavFor(lang: Lang): Link[] {
  if (lang === 'en') return mainNav;
  return [
    { href: '/es/precios', label: 'Precios' },
    { href: '/features', label: 'Funciones (en inglés)' },
  ];
}

/** The footer's link groups in a language. */
export function footerNavFor(lang: Lang) {
  if (lang === 'en') return null; // English uses footerNav from config/site.ts
  return {
    product: [
      { href: '/es/', label: 'Inicio' },
      { href: '/es/precios', label: 'Precios' },
      { href: '/features/all', label: 'Todas las funciones (en inglés)' },
    ],
    company: [{ href: '/switch', label: 'Cámbiese desde Jobber o Yardbook (en inglés)' }],
    legal: [
      { href: '/legal/privacy', label: 'Privacidad' },
      { href: '/legal/terms', label: 'Términos' },
      { href: '/legal/sms-terms', label: 'Términos de SMS' },
    ],
  };
}

export { links };
