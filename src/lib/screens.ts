/**
 * Product screenshots from kit/screenshots, with their alt text.
 * Only screens listed here can be used on the site, so every one has alt text and
 * the ones the kit says not to publish (S1-03, S1-11) can't slip in.
 * Sample data: "Acme Drainage", Knoxville TN. The app chrome is DrainBid Dark Slate. The homeowner
 * pages and company website (D4-*, D5-01, D6-04, D6-05, D7-04, D7-05) and S1-05 show the sample
 * company's own logo and brown brand color (white-label branding).
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../../kit/screenshots/**/*.png', { eager: true });

type Screen = { alt: string; kind: 'phone' | 'desktop' };

export const screens = {
  'D3-03': { kind: 'phone', alt: 'DrainBid crew app taking off a 40 ft downspout extension trench, with depth and width in inches' },
  'D3-04': { kind: 'phone', alt: 'DrainBid crew app pricing the labor for a new estimate' },
  'D3-05': { kind: 'phone', alt: 'DrainBid crew app reviewing a quote before texting it to the customer' },
  'D4-01': { kind: 'phone', alt: "A homeowner's estimate page, opened from a text from Acme Drainage" },
  'D4-02': { kind: 'phone', alt: 'A homeowner\'s estimate on their phone, signed and accepted' },
  'D4-03': { kind: 'phone', alt: 'A homeowner paying the deposit by card on the estimate page' },
  'D5-01': { kind: 'desktop', alt: "Acme Drainage's company website with the Request a bid form" },
  'D5-04': { kind: 'desktop', alt: 'DrainBid admin site estimate with line items, cost, markup and margin' },
  'D5-06': { kind: 'desktop', alt: 'DrainBid admin site sending a quote to the customer by text' },
  'D1-01': { kind: 'phone', alt: "DrainBid crew app showing today's route of stops" },
  'D1-02': { kind: 'phone', alt: 'DrainBid crew app clock in screen' },
  'D1-03': { kind: 'phone', alt: 'DrainBid crew app with the job timer running on a stop' },
  'D2-03': { kind: 'phone', alt: 'DrainBid crew app recording the 811 ticket number before digging' },
  'D2-04': { kind: 'phone', alt: 'DrainBid crew app with photos of the 811 utility marks from each angle' },
  'D2-06': { kind: 'phone', alt: 'DrainBid crew app starting a job after the site log is saved' },
  'D6-02': { kind: 'phone', alt: 'DrainBid crew app pricing a change order with a photo of the extra work' },
  'D6-05': { kind: 'phone', alt: 'A homeowner approving a photo change order on their phone' },
  'D7-03': { kind: 'phone', alt: 'DrainBid crew app completing a job with photos' },
  'D7-04': { kind: 'phone', alt: "A homeowner's bill with completion photos and the balance due" },
  'D7-05': { kind: 'phone', alt: 'A homeowner signing off on finished work' },
  'D8-02': { kind: 'phone', alt: "DrainBid crew app moving a whole day's route to a rain date" },
  'S1-05': { kind: 'desktop', alt: 'DrainBid admin site settings for the company logo and colors' },
  'S1-14': { kind: 'phone', alt: 'DrainBid crew app importing customers from Jobber' },
  'admin-customer-updates-log': {
    kind: 'desktop',
    alt: 'DrainBid admin site job page listing the booking and "still on the schedule" texts a customer got',
  },
  'admin-schedule-update-settings': {
    kind: 'desktop',
    alt: 'DrainBid admin site settings for customer schedule updates: on or off, usual start time, time zone and how often',
  },
  'admin-target-week': { kind: 'desktop', alt: "DrainBid admin site setting a job's target week before it's on a route" },
  'admin-quickbooks-two-way': {
    kind: 'desktop',
    alt: 'DrainBid admin site QuickBooks two-way sync settings, with a customer match to review',
  },
} satisfies Record<string, Screen>;

export type ScreenId = keyof typeof screens;

export function screen(id: ScreenId) {
  const path = Object.keys(files).find((p) => p.endsWith(`/${id}.png`));
  if (!path) throw new Error(`Screenshot ${id}.png isn't in kit/screenshots`);
  return { src: files[path].default, ...(screens[id] as Screen) };
}
