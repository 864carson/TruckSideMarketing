// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { legalDraft } from './src/legal/details.ts';

// The production domain isn't decided yet (kit/README.md, "Decisions still open").
// Set PUBLIC_SITE_URL when it is; drainbid.com is only a placeholder.
const site = process.env.PUBLIC_SITE_URL ?? 'https://drainbid.com';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Legal pages stay out until src/legal/details.ts has no placeholders left; the Spanish
      // ones (placeholders until legal supplies its own translation) stay out until then too.
      filter: (page) => !page.includes('/es/legal/') && !(legalDraft && page.includes('/legal/')),
    }),
  ],
});
