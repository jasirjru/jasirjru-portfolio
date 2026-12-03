import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jasirjru-portfolio.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  vite: {
    // onnxruntime-web ships its own wasm loader; keep it out of dependency pre-bundling.
    optimizeDeps: { exclude: ['onnxruntime-web'] },
  },
});
