/** Browser helpers shared by the calculators' scripts: reading the fields and writing the results. */
import type { Lang } from '../../i18n';
import { calculatorStrings } from '../../i18n/calculators';

export const pageLang = (): Lang => (document.documentElement.lang === 'es' ? 'es' : 'en');

export const strings = () => calculatorStrings[pageLang()];

/**
 * A typed number, or null when the field is blank or isn't a number. Takes "1,250" in
 * English and "2,5" (decimal comma) in Spanish, as people type them.
 */
export function parseNumber(raw: string, lang: Lang): number | null {
  let text = raw.trim().replace(/\s|\$|%/g, '');
  if (!text) return null;
  if (text.includes(',')) {
    const decimalComma = lang === 'es' && !text.includes('.') && /,\d{1,2}$/.test(text);
    text = decimalComma ? text.replace(',', '.') : text.replace(/,/g, '');
  }
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(text)) return null;
  return Number(text);
}

export function formatters(lang: Lang) {
  const locale = calculatorStrings[lang].numberLocale;
  const cache = new Map<number, Intl.NumberFormat>();
  const num = (value: number, digits = 0) => {
    if (!cache.has(digits)) cache.set(digits, new Intl.NumberFormat(locale, { minimumFractionDigits: 0, maximumFractionDigits: digits }));
    return cache.get(digits)!.format(value);
  };
  const fixed = (value: number, digits: number) =>
    new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
  const money = (value: number) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).format(value);
  /** Whole dollars, for yearly totals: "$288,889". */
  const dollars = (value: number) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  return { num, fixed, money, dollars };
}

/** The calculator's fields and outputs by their data attributes. */
export function bind(root: HTMLElement) {
  const lang = pageLang();
  const field = <T extends HTMLInputElement | HTMLSelectElement = HTMLInputElement>(name: string) =>
    root.querySelector<T>(`[name="${name}"]`)!;
  return {
    lang,
    field,
    value: (name: string) => parseNumber(field(name).value, lang),
    checked: (name: string) => root.querySelector<HTMLInputElement>(`[name="${name}"]:checked`)?.value ?? null,
    out: (key: string) => root.querySelector<HTMLElement>(`[data-out="${key}"]`)!,
    set: (key: string, text: string) => {
      const el = root.querySelector<HTMLElement>(`[data-out="${key}"]`);
      if (el && el.textContent !== text) el.textContent = text;
    },
    show: (key: string, visible: boolean) => {
      const el = root.querySelector<HTMLElement>(`[data-out="${key}"]`);
      if (el) el.hidden = !visible;
    },
  };
}

/** Runs `update` now and on every change to the form. */
export function live(root: HTMLElement, update: () => void) {
  root.addEventListener('input', update);
  root.addEventListener('change', update);
  update();
}
