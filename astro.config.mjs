// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are filled in by the GitHub Pages workflow.
// Locally they fall back to the root, so `npm run dev` just works.
export default defineConfig({
  site: process.env.SITE_URL || 'https://thawrom.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
