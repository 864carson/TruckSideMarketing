/**
 * Product screenshots from kit/screenshots, with their alt text.
 * Only screens listed here can be used on the site, so every one has alt text and
 * the ones the kit says not to publish (S1-03, S1-11) can't slip in.
 * Sample data: "Acme Drainage", Knoxville TN. The app chrome is DrainBid Dark Slate. The homeowner
 * pages and company website (D4-*, D5-01, D6-04, D6-05, D7-04, D7-05) and S1-05 show the sample
 * company's own logo and brown brand color (white-label branding).
 * Spanish pages use the same screen in Spanish from kit/screenshots/product-flows-es when there is
 * one (every product-flows screen has one; the admin-*.png screens don't yet).
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('../../kit/screenshots/**/*.png', { eager: true });

/** `altEs` is the alt text on Spanish pages. */
type Screen = { alt: string; altEs: string; kind: 'phone' | 'desktop' };

export const screens = {
  'D3-03': {
    kind: 'phone',
    alt: 'DrainBid crew app taking off a 40 ft downspout extension trench, with depth and width in inches',
    altEs: 'App de la cuadrilla de DrainBid midiendo una zanja de 40 pies para extender un bajante, con la profundidad y el ancho en pulgadas',
  },
  'D3-04': {
    kind: 'phone',
    alt: 'DrainBid crew app pricing the labor for a new estimate',
    altEs: 'App de la cuadrilla de DrainBid poniendo precio a la mano de obra de una nueva cotización',
  },
  'D3-05': {
    kind: 'phone',
    alt: 'DrainBid crew app reviewing a quote before texting it to the customer',
    altEs: 'App de la cuadrilla de DrainBid revisando una cotización antes de enviarla por mensaje al cliente',
  },
  'D4-01': {
    kind: 'phone',
    alt: "A homeowner's estimate page, opened from a text from Acme Drainage",
    altEs: 'La página de la cotización de un cliente, abierta desde un mensaje de Acme Drainage',
  },
  'D4-02': {
    kind: 'phone',
    alt: 'A homeowner\'s estimate on their phone, signed and accepted',
    altEs: 'La cotización de un cliente en su teléfono, firmada y aceptada',
  },
  'D4-03': {
    kind: 'phone',
    alt: 'A homeowner paying the deposit by card on the estimate page',
    altEs: 'Un cliente pagando el depósito con tarjeta en la página de la cotización',
  },
  'D5-01': {
    kind: 'desktop',
    alt: "Acme Drainage's company website with the Request a bid form",
    altEs: 'El sitio web de Acme Drainage con el formulario para pedir una cotización',
  },
  'D5-04': {
    kind: 'desktop',
    alt: 'DrainBid admin site estimate with line items, cost, markup and margin',
    altEs: 'Cotización en el sitio de la oficina de DrainBid, con conceptos, costo, recargo y margen',
  },
  'D5-06': {
    kind: 'desktop',
    alt: 'DrainBid admin site sending a quote to the customer by text',
    altEs: 'El sitio de la oficina de DrainBid enviando una cotización al cliente por mensaje',
  },
  'D1-01': {
    kind: 'phone',
    alt: "DrainBid crew app showing today's route of stops",
    altEs: 'App de la cuadrilla de DrainBid con la ruta de paradas de hoy',
  },
  'D1-02': {
    kind: 'phone',
    alt: 'DrainBid crew app clock in screen',
    altEs: 'Pantalla para registrar la entrada en la app de la cuadrilla de DrainBid',
  },
  'D1-03': {
    kind: 'phone',
    alt: 'DrainBid crew app with the job timer running on a stop',
    altEs: 'App de la cuadrilla de DrainBid con el cronómetro del trabajo corriendo en una parada',
  },
  'D2-03': {
    kind: 'phone',
    alt: 'DrainBid crew app recording the 811 ticket number before digging',
    altEs: 'App de la cuadrilla de DrainBid registrando el número de ticket del 811 antes de excavar',
  },
  'D2-04': {
    kind: 'phone',
    alt: 'DrainBid crew app with photos of the 811 utility marks from each angle',
    altEs: 'App de la cuadrilla de DrainBid con fotos de las marcas de servicios públicos del 811 desde cada ángulo',
  },
  'D2-06': {
    kind: 'phone',
    alt: 'DrainBid crew app starting a job after the site log is saved',
    altEs: 'App de la cuadrilla de DrainBid empezando un trabajo después de guardar el registro del sitio',
  },
  'D6-02': {
    kind: 'phone',
    alt: 'DrainBid crew app pricing a change order with a photo of the extra work',
    altEs: 'App de la cuadrilla de DrainBid poniendo precio a una orden de cambio con una foto del trabajo extra',
  },
  'D6-05': {
    kind: 'phone',
    alt: 'A homeowner approving a photo change order on their phone',
    altEs: 'Un cliente aprobando en su teléfono una orden de cambio con foto',
  },
  'D7-03': {
    kind: 'phone',
    alt: 'DrainBid crew app completing a job with photos',
    altEs: 'App de la cuadrilla de DrainBid completando un trabajo con fotos',
  },
  'D7-04': {
    kind: 'phone',
    alt: "A homeowner's bill with completion photos and the balance due",
    altEs: 'La factura de un cliente con fotos del trabajo terminado y el saldo pendiente',
  },
  'D7-05': {
    kind: 'phone',
    alt: 'A homeowner signing off on finished work',
    altEs: 'Un cliente dando su visto bueno al trabajo terminado',
  },
  'D8-02': {
    kind: 'phone',
    alt: "DrainBid crew app moving a whole day's route to a rain date",
    altEs: 'App de la cuadrilla de DrainBid moviendo la ruta de todo un día a otra fecha por lluvia',
  },
  'S1-05': {
    kind: 'desktop',
    alt: 'DrainBid admin site settings for the company logo and colors',
    altEs: 'Configuración del logo y los colores de la empresa en el sitio de la oficina de DrainBid',
  },
  'S1-14': {
    kind: 'phone',
    alt: 'DrainBid crew app importing customers from Jobber',
    altEs: 'App de la cuadrilla de DrainBid importando clientes desde Jobber',
  },
  'admin-customer-updates-log': {
    kind: 'desktop',
    alt: 'DrainBid admin site job page listing the booking and "still on the schedule" texts a customer got',
    altEs: 'Página de un trabajo en el sitio de la oficina de DrainBid con los mensajes de reserva y de "sigue en la agenda" que recibió un cliente',
  },
  'admin-schedule-update-settings': {
    kind: 'desktop',
    alt: 'DrainBid admin site settings for customer schedule updates: on or off, usual start time, time zone and how often',
    altEs: 'Configuración de los avisos de la agenda en el sitio de la oficina de DrainBid: activados o no, hora de inicio habitual, zona horaria y frecuencia',
  },
  'admin-target-week': {
    kind: 'desktop',
    alt: "DrainBid admin site setting a job's target week before it's on a route",
    altEs: 'El sitio de la oficina de DrainBid fijando la semana objetivo de un trabajo antes de que esté en una ruta',
  },
  'admin-quickbooks-two-way': {
    kind: 'desktop',
    alt: 'DrainBid admin site QuickBooks two-way sync settings, with a customer match to review',
    altEs: 'Configuración de la sincronización bidireccional con QuickBooks en el sitio de la oficina de DrainBid, con una coincidencia de cliente por revisar',
  },
} satisfies Record<string, Screen>;

export type ScreenId = keyof typeof screens;

const SPANISH_DIR = '/product-flows-es/';

/** A screen's image and alt text in a language: the Spanish screenshot on Spanish pages, when there is one. */
export function screen(id: ScreenId, lang: Lang = 'en') {
  const paths = Object.keys(files).filter((p) => p.endsWith(`/${id}.png`));
  const english = paths.find((p) => !p.includes(SPANISH_DIR));
  if (!english) throw new Error(`Screenshot ${id}.png isn't in kit/screenshots`);
  const path = (lang === 'es' && paths.find((p) => p.includes(SPANISH_DIR))) || english;
  const { alt, altEs, kind } = screens[id] as Screen;
  return { src: files[path].default, alt: lang === 'es' ? altEs : alt, kind };
}
