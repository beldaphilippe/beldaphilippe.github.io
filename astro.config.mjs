import { defineConfig } from 'astro/config';

export default defineConfig({
  // site: 'https://your-domain.com',   // uncomment once known: enables hreflang alternate links
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false, // src/pages/index.astro handles "/" itse
    },
  },
});
