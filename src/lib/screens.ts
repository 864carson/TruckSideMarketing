/**
 * Product screenshots from kit/screenshots, with their alt text.
 * Only screens listed here can be used on the site, so every one has alt text and
 * the ones the kit says not to publish (S1-03, S1-11) can't slip in.
 * Sample data: "Acme Drainage", Knoxville TN. The app chrome is TruckSide Dark Slate. The homeowner
 * pages and company website (D4-*, D5-01, D6-04, D6-05, D7-04, D7-05) and S1-05 show the sample
 * company's own logo and brown brand color (white-label branding).
 * Spanish pages use the same screen in Spanish when there is one: product-flows-es/ (every
 * product-flows screen), admin-es/ (some of the admin-*.png crops), crew-es/ (the crew-*.png
 * screens) and homeowner-es/.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('../../kit/screenshots/**/*.png', { eager: true });

/** `altEs` is the alt text on Spanish pages. */
type Screen = { alt: string; altEs: string; kind: 'phone' | 'desktop' };

export const screens = {
  'D3-03': {
    kind: 'phone',
    alt: 'TruckSide crew app taking off a 40 ft downspout extension trench, with depth and width in inches',
    altEs: 'App de la cuadrilla de TruckSide midiendo una zanja de 40 pies para extender un bajante, con la profundidad y el ancho en pulgadas',
  },
  'D3-04': {
    kind: 'phone',
    alt: 'TruckSide crew app pricing the labor for a new estimate',
    altEs: 'App de la cuadrilla de TruckSide poniendo precio a la mano de obra de una nueva cotización',
  },
  'D3-05': {
    kind: 'phone',
    alt: 'TruckSide crew app reviewing a quote before texting it to the customer',
    altEs: 'App de la cuadrilla de TruckSide revisando una cotización antes de enviarla por mensaje al cliente',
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
    alt: "A homeowner's accepted estimate with a button to pay the $457.20 deposit by card",
    altEs: 'La cotización aceptada de un cliente, con un botón para pagar con tarjeta el depósito de $457.20',
  },
  'D5-01': {
    kind: 'desktop',
    alt: "Acme Drainage's company website with the Request a bid form",
    altEs: 'El sitio web de Acme Drainage con el formulario para pedir una cotización',
  },
  'D5-04': {
    kind: 'desktop',
    alt: 'TruckSide admin site estimate with line items, cost, markup and margin',
    altEs: 'Cotización en el sitio de la oficina de TruckSide, con conceptos, costo, recargo y margen',
  },
  'D5-06': {
    kind: 'desktop',
    alt: 'TruckSide admin site sending a quote to the customer by text',
    altEs: 'El sitio de la oficina de TruckSide enviando una cotización al cliente por mensaje',
  },
  'D1-01': {
    kind: 'phone',
    alt: "TruckSide crew app showing today's route of stops",
    altEs: 'App de la cuadrilla de TruckSide con la ruta de paradas de hoy',
  },
  'D1-02': {
    kind: 'phone',
    alt: 'TruckSide crew app clock in screen',
    altEs: 'Pantalla para registrar la entrada en la app de la cuadrilla de TruckSide',
  },
  'D1-03': {
    kind: 'phone',
    alt: 'TruckSide crew app with the job timer running on a stop',
    altEs: 'App de la cuadrilla de TruckSide con el cronómetro del trabajo corriendo en una parada',
  },
  'D2-03': {
    kind: 'phone',
    alt: 'TruckSide crew app recording the 811 ticket number before digging',
    altEs: 'App de la cuadrilla de TruckSide registrando el número de ticket del 811 antes de excavar',
  },
  'D2-04': {
    kind: 'phone',
    alt: 'TruckSide crew app with photos of the 811 utility marks from each angle',
    altEs: 'App de la cuadrilla de TruckSide con fotos de las marcas de servicios públicos del 811 desde cada ángulo',
  },
  'D2-06': {
    kind: 'phone',
    alt: 'TruckSide crew app starting a job after the site log is saved',
    altEs: 'App de la cuadrilla de TruckSide empezando un trabajo después de guardar el registro del sitio',
  },
  'D6-02': {
    kind: 'phone',
    alt: 'TruckSide crew app pricing a change order with a photo of the extra work',
    altEs: 'App de la cuadrilla de TruckSide poniendo precio a una orden de cambio con una foto del trabajo extra',
  },
  'D6-05': {
    kind: 'phone',
    alt: 'A homeowner approving a photo change order on their phone',
    altEs: 'Un cliente aprobando en su teléfono una orden de cambio con foto',
  },
  'D7-03': {
    kind: 'phone',
    alt: 'TruckSide crew app completing a job with photos',
    altEs: 'App de la cuadrilla de TruckSide completando un trabajo con fotos',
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
    alt: "TruckSide crew app moving a whole day's route to a rain date",
    altEs: 'App de la cuadrilla de TruckSide moviendo la ruta de todo un día a otra fecha por lluvia',
  },
  'D10-01': {
    kind: 'phone',
    alt: "TruckSide crew app Today screen with the Emergency: clear the rest of the day button above the crew's stops",
    altEs: 'Pantalla Hoy de la app de la cuadrilla de TruckSide con el botón Emergencia: liberar el resto del día sobre las paradas de la cuadrilla',
  },
  'D10-02': {
    kind: 'phone',
    alt: 'TruckSide crew app after an emergency call-out: 2 stops moved to tomorrow and those customers texted, the finished stop still on today',
    altEs: 'App de la cuadrilla de TruckSide después de una llamada de emergencia: 2 paradas movidas a mañana y esos clientes avisados, la parada terminada sigue en hoy',
  },
  'S1-05': {
    kind: 'desktop',
    alt: 'TruckSide admin site settings for the company logo and colors',
    altEs: 'Configuración del logo y los colores de la empresa en el sitio de la oficina de TruckSide',
  },
  'S1-14': {
    kind: 'phone',
    alt: 'TruckSide crew app importing customers from Jobber',
    altEs: 'App de la cuadrilla de TruckSide importando clientes desde Jobber',
  },
  'admin-customer-updates-log': {
    kind: 'desktop',
    alt: 'TruckSide admin site job page listing the booking and "still on the schedule" texts a customer got',
    altEs: 'Página de un trabajo en el sitio de la oficina de TruckSide con los mensajes de reserva y de "sigue en la agenda" que recibió un cliente',
  },
  'admin-schedule-update-settings': {
    kind: 'desktop',
    alt: 'TruckSide admin site settings for customer schedule updates: on or off, usual start time, time zone and how often',
    altEs: 'Configuración de los avisos de la agenda en el sitio de la oficina de TruckSide: activados o no, hora de inicio habitual, zona horaria y frecuencia',
  },
  'admin-target-week': {
    kind: 'desktop',
    alt: "TruckSide admin site setting a job's target week before it's on a route",
    altEs: 'El sitio de la oficina de TruckSide fijando la semana objetivo de un trabajo antes de que esté en una ruta',
  },
  'admin-business-overview': {
    kind: 'desktop',
    alt: "TruckSide dashboard's How it's going tiles: new leads, win and close rates, approved estimates, completed work and hours for the last 30 days",
    altEs: 'Los recuadros de Cómo va el negocio en el panel de TruckSide: prospectos nuevos, tasas de éxito y de cierre, cotizaciones aprobadas, trabajo terminado y horas de los últimos 30 días',
  },
  'admin-stops-under-target': {
    kind: 'desktop',
    alt: 'TruckSide dashboard card of stops under the $60 hourly target, with two weekly stops to reprice and a suggested price for each',
    altEs: 'Tarjeta del panel de TruckSide con las paradas debajo de la meta de $60 por hora, dos paradas semanales para ajustar precio y el precio sugerido para cada una',
  },
  'admin-rate-audit': {
    kind: 'desktop',
    alt: 'TruckSide rate audit listing recurring customers from lowest to highest $/hr, with two flagged to reprice or drop',
    altEs: 'Auditoría de tarifas de TruckSide con los clientes recurrentes del $/h más bajo al más alto, dos marcados para ajustar precio o dejar',
  },
  'admin-stop-rate-badges': {
    kind: 'desktop',
    alt: "A crew's day route in TruckSide with a green $85/hr badge on one stop and a yellow $57/hr low margin badge on the next",
    altEs: 'La ruta del día de una cuadrilla en TruckSide con un indicador verde de $85/h en una parada y uno amarillo de $57/h, margen bajo, en la siguiente',
  },
  'homeowner-company-website': {
    kind: 'phone',
    alt: "A contractor's TruckSide website on a phone: Acme Drainage's logo, the headline \"Yard and outdoor work, bid fast and done right.\" and a Request a Bid button",
    altEs: 'El sitio web de un contratista en TruckSide en un teléfono: el logotipo de Acme Drainage, el título "Trabajos de jardín y exteriores, cotizados rápido y bien hechos." y un botón Pedir cotización',
  },
  'homeowner-company-website-services': {
    kind: 'phone',
    alt: "A contractor's TruckSide website on a phone listing the services it chose under What we do: French drains, Downspout and gutter drains, Grading and swales, Dry wells",
    altEs: 'El sitio web de un contratista en TruckSide en un teléfono con los servicios que eligió en Lo que hacemos: drenajes franceses, drenajes de bajantes y canaletas, nivelación y zanjas, pozos secos',
  },
  'admin-website-services': {
    kind: 'desktop',
    alt: 'TruckSide admin site Settings, Website tab: six services on the website, each with its trade or Your own, and buttons to move, edit the words or remove it',
    altEs: 'Pestaña Sitio web de la configuración en el sitio de la oficina de TruckSide: seis servicios en el sitio web, cada uno con su tipo de trabajo o Propio, y botones para moverlo, editar sus palabras o quitarlo',
  },
  'admin-review-request-sent': {
    kind: 'desktop',
    alt: "TruckSide admin site job page showing the Google review request texted to the customer when the job was completed",
    altEs: 'Página de un trabajo en el sitio de la oficina de TruckSide con la solicitud de reseña en Google enviada por mensaje al cliente al completar el trabajo',
  },
  'admin-review-request-settings': {
    kind: 'desktop',
    alt: 'TruckSide admin site settings for Google review requests: the review link, on or off, when to send it and the language of the text',
    altEs: 'Configuración de las solicitudes de reseñas en Google en el sitio de la oficina de TruckSide: el enlace de reseñas, activadas o no, cuándo se envía y el idioma del mensaje',
  },
  'admin-export-data': {
    kind: 'desktop',
    alt: 'TruckSide admin site settings, Export your data: spreadsheets, a full copy of every record, and your photos in one .zip, with a Download all data button',
    altEs: 'Configuración del sitio de la oficina de TruckSide, Exporte sus datos: hojas de cálculo, una copia completa de cada registro y sus fotos en un .zip, con el botón Descargar todos los datos',
  },
  'admin-export-data-phone': {
    kind: 'phone',
    alt: 'TruckSide admin site on a phone: Export your data, with a Download all data button',
    altEs: 'El sitio de la oficina de TruckSide en un teléfono: Exporte sus datos, con el botón Descargar todos los datos',
  },
  'crew-pricebook-quote': {
    kind: 'phone',
    alt: 'TruckSide crew app starting an estimate from the Mulch bed refresh template, with the yards of mulch, crew hours and trip charge to adjust',
    altEs: 'App de la cuadrilla de TruckSide empezando una cotización con la plantilla Mulch bed refresh, con las yardas de mantillo, las horas de la cuadrilla y el cargo por viaje para ajustar',
  },
  'crew-measure-pavers': {
    kind: 'phone',
    alt: 'TruckSide crew app measuring a 144 sq ft paver patio: 159 sq ft of pavers, 2.2 yd of compacted base and 0.5 yd of bedding sand, each matched to a price book item',
    altEs: 'App de la cuadrilla de TruckSide midiendo un patio de adoquines de 144 pies cuadrados: 159 pies² de adoquines, 2.2 yd de base compactada y arena de asiento, cada uno con su concepto de la lista de precios',
  },
  'crew-measure-wall': {
    kind: 'phone',
    alt: 'TruckSide crew app measuring a retaining wall 20 ft long and 2 ft high: 63 wall blocks and 16 caps, each matched to a price book item',
    altEs: 'App de la cuadrilla de TruckSide midiendo un muro de contención de 20 pies de largo y 2 de alto: 63 bloques de muro y 16 remates, cada uno con su concepto de la lista de precios',
  },
  'crew-zone-template': {
    kind: 'phone',
    alt: 'TruckSide crew app starting an estimate from the Add a sprinkler zone template: a zone valve, 100 ft of pipe, six spray heads, crew hours and a trip charge',
    altEs: 'App de la cuadrilla de TruckSide empezando una cotización con la plantilla Add a sprinkler zone: una válvula de zona, 100 pies de tubo, seis rociadores, horas de cuadrilla y un cargo por viaje',
  },
  'crew-measure-mowing': {
    kind: 'phone',
    alt: 'TruckSide crew app measuring a 6,200 sq ft lawn for mowing: 6.2 × 1,000 sq ft of lawn to mow, matched to the price book item Mowing, trim and blow (per 1,000 sq ft)',
    altEs: 'App de la cuadrilla de TruckSide midiendo un césped de 6,200 pies² para cortar: 6.2 × 1,000 pies² de pasto por cortar, con el concepto Mowing, trim and blow (per 1,000 sq ft) de la lista de precios',
  },
  'crew-skip-visit': {
    kind: 'phone',
    alt: "TruckSide crew app skipping today's visit of a weekly mow and edge, with the reason Customer away and Text the customer turned on",
    altEs: 'App de la cuadrilla de TruckSide omitiendo la visita de hoy de un corte semanal, con el motivo Cliente fuera y Avisar al cliente por texto activado',
  },
  'crew-new-job-recurring': {
    kind: 'phone',
    alt: 'TruckSide crew app starting a new job to quote, with Recurring visits turned on so the quote is held to the minimum per visit',
    altEs: 'App de la cuadrilla de TruckSide empezando un trabajo nuevo para cotizar, con Visitas recurrentes activado para que la cotización se ajuste al mínimo por visita',
  },
  'admin-stop-season': {
    kind: 'desktop',
    alt: "TruckSide admin site: a weekly stop's season, March 15 to November 15, every other week from October 1, and its upcoming visits jumping from November 3 to March 16",
    altEs: 'Sitio de la oficina de TruckSide: la temporada de una parada semanal, del 15 de marzo al 15 de noviembre, cada dos semanas desde el 1 de octubre, y sus próximas visitas, que pasan del 3 de noviembre al 16 de marzo',
  },
  'admin-skip-visit': {
    kind: 'desktop',
    alt: "TruckSide admin site skipping a weekly stop's November 3 visit, with the reason Customer away and Text the customer, with their next visit checked",
    altEs: 'Sitio de la oficina de TruckSide omitiendo la visita del 3 de noviembre de una parada semanal, con el motivo Cliente fuera y Avisar al cliente por texto, con su próxima visita marcado',
  },
  'admin-prepay-from-season': {
    kind: 'desktop',
    alt: "TruckSide admin site offering a pre-pay plan filled in from the stop's season: 2027 season, March 15 to November 15, 32 visits at $45 less 10%, $1,296.00 paid up front",
    altEs: 'Sitio de la oficina de TruckSide ofreciendo un plan prepagado tomado de la temporada de la parada: temporada 2027, del 15 de marzo al 15 de noviembre, 32 visitas de $45 menos 10%, $1,296.00 pagados por adelantado',
  },
  'admin-minimum-per-visit': {
    kind: 'desktop',
    alt: 'TruckSide admin site minimum charge settings: a $350 minimum for projects and a $35 minimum per visit for recurring maintenance, with its own line, Minimum visit charge',
    altEs: 'Configuración del cargo mínimo en el sitio de la oficina de TruckSide: un mínimo de $350 para proyectos y un mínimo de $35 por visita para el mantenimiento recurrente, con su propia línea, Minimum visit charge',
  },
  'admin-quickbooks-two-way': {
    kind: 'desktop',
    alt: 'TruckSide admin site QuickBooks two-way sync settings, with a customer match to review',
    altEs: 'Configuración de la sincronización bidireccional con QuickBooks en el sitio de la oficina de TruckSide, con una coincidencia de cliente por revisar',
  },
  'crew-record-payment': {
    kind: 'phone',
    alt: 'TruckSide crew app recording $100 cash toward a $257.20 balance, with a note that $157.20 will still be owed and the customer is texted a receipt',
    altEs: 'App de la cuadrilla de TruckSide registrando $100 en efectivo de un saldo de $257.20, con un aviso de que quedarán $157.20 pendientes y el cliente recibe un recibo por mensaje',
  },
  'admin-record-payment': {
    kind: 'desktop',
    alt: 'TruckSide admin site recording a $200 check toward a $457.20 balance, with a note that $257.20 will still be owed and the customer is texted a receipt',
    altEs: 'Sitio de la oficina de TruckSide registrando un cheque de $200 de un saldo de $457.20, con un aviso de que quedarán $257.20 pendientes y el cliente recibe un recibo por mensaje',
  },
  'admin-partial-payment': {
    kind: 'desktop',
    alt: 'TruckSide admin site invoice after a $200 check: paid so far $200, balance due $257.20, and the receipt texted to the customer',
    altEs: 'Factura en el sitio de la oficina de TruckSide después de un cheque de $200: pagado hasta ahora $200 y saldo pendiente de $257.20',
  },
  'homeowner-bill-partial-payment': {
    kind: 'phone',
    alt: "Homeowner's bill on a phone: deposit paid, a $200 payment received, $257.20 balance due and a Pay $257.20 button",
    altEs: 'La factura del cliente en un teléfono: depósito pagado, un pago recibido de $200, saldo pendiente de $257.20 y el botón Pagar $257.20',
  },
} satisfies Record<string, Screen>;

export type ScreenId = keyof typeof screens;

/** Spanish screens live in a folder ending in -es (product-flows-es/, admin-es/). */
const SPANISH_DIR = /-es\//;

/** A screen's image and alt text in a language: the Spanish screenshot on Spanish pages, when there is one. */
export function screen(id: ScreenId, lang: Lang = 'en') {
  const paths = Object.keys(files).filter((p) => p.endsWith(`/${id}.png`));
  const english = paths.find((p) => !SPANISH_DIR.test(p));
  if (!english) throw new Error(`Screenshot ${id}.png isn't in kit/screenshots`);
  const path = (lang === 'es' && paths.find((p) => SPANISH_DIR.test(p))) || english;
  const { alt, altEs, kind } = screens[id] as Screen;
  return { src: files[path].default, alt: lang === 'es' ? altEs : alt, kind };
}
