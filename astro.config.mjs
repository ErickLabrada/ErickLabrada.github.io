// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://ericklabrada.github.io', // TODO: update to the Vercel / custom domain at launch
  // Pages are prerendered (static); only src/pages/api/* run as Vercel functions (prerender = false).
  adapter: vercel(),
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
