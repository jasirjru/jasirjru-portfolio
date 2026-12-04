import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://jasirjru-portfolio.vercel.app';

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Writes sitemap-index.xml + sitemap-0.xml at build time; the 404 page is not a real page to index.
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  vite: {
    // onnxruntime-web ships its own wasm loader; keep it out of dependency pre-bundling.
    optimizeDeps: { exclude: ['onnxruntime-web'] },
  },
});
