// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: change this to your real domain (used for sitemap, RSS and canonical URLs).
  site: 'https://example.com',
  integrations: [sitemap()],
  // Astro outputs a fully static site by default into ./dist —
  // perfect for serving from nginx/Apache on your EC2 box, or any static host.
  output: 'static',
});
