// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Every page kept its WordPress URL. Redirects for WordPress system URLs are in public/_redirects.
export default defineConfig({
  site: 'https://lejeunejustice.theblancolawfirm.com',
  trailingSlash: 'ignore', // 'always' makes `astro dev` 404 on /contact; the build output is the same
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !/\/(thank-you|404)\/$/.test(page) })],
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
