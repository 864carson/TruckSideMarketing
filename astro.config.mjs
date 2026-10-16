// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The production domain isn't decided yet (kit/README.md, "Decisions still open").
// Set PUBLIC_SITE_URL when it is; drainbid.com is only a placeholder.
const site = process.env.PUBLIC_SITE_URL ?? 'https://drainbid.com';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Legal pages are placeholders until the real text exists.
      filter: (page) => !page.includes('/legal/'),
    }),
  ],
});
