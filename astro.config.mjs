// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
// Static output (default) — deploy-ready for Vercel: import the repo and
// Vercel's Astro framework preset builds `dist/` with zero extra config.
export default defineConfig({
  site: 'https://algorabia.com',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: false })],
});
