// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Public URL of the deployed site. Override with SITE_URL when deploying elsewhere.
const SITE_URL = process.env.SITE_URL || 'https://fast-pwr-mahir.vercel.app';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  // Pages stay static; only /api/contact/ runs on demand, as a Vercel function.
  adapter: vercel(),
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    react(),
    sitemap({
      changefreq: 'monthly',
      // The About page is the project's own page; give it top priority.
      serialize(item) {
        if (item.url.endsWith('/about/')) return { ...item, priority: 1.0 };
        if (item.url === `${SITE_URL}/`) return { ...item, priority: 0.9 };
        return { ...item, priority: 0.6 };
      },
    }),
  ],
  image: { responsiveStyles: true },
  vite: { plugins: [tailwindcss()] },
});
