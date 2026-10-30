// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { legalDraft } from './src/legal/details.ts';
import { pageInEachLang } from './src/i18n/index.ts';

// The production domain isn't decided yet (kit/README.md, "Decisions still open").
// Set PUBLIC_SITE_URL when it is; truckside.com is only a placeholder.
const site = process.env.PUBLIC_SITE_URL ?? 'https://truckside.com';

/**
 * Pages in the sitemap. Legal pages stay out until src/legal/details.ts has no placeholders left;
 * the Spanish ones (placeholders until legal supplies its own translation) stay out until then too.
 * The Customers pages are noindex until there are real customer quotes (launch.customerStories in
 * src/config/site.ts): add them back when that switch flips.
 * @param {string} page
 */
const inSitemap = (page) =>
  !page.includes('/es/legal/') && !(legalDraft && page.includes('/legal/')) && !/\/(customers|es\/clientes)\/?$/.test(page);

/**
 * A path as the sitemap writes it: absolute, with a trailing slash.
 * @param {string} path
 */
const sitemapUrl = (path) => new URL(path.endsWith('/') ? path : `${path}/`, site).href;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: inSitemap,
      // Each page with an English and a Spanish version lists both (and English as x-default), the
      // same pairs as the hreflang links in each page's <head> (src/i18n pagePairs). Only when both
      // versions are in the sitemap.
      serialize(item) {
        const versions = pageInEachLang(new URL(item.url).pathname);
        if (!versions) return item;
        const en = sitemapUrl(versions.en);
        const es = sitemapUrl(versions.es);
        if (!inSitemap(en) || !inSitemap(es)) return item;
        return {
          ...item,
          links: [
            { lang: 'en', url: en },
            { lang: 'es', url: es },
            { lang: 'x-default', url: en },
          ],
        };
      },
    }),
  ],
});
