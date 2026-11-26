import { defineConfig } from 'vite';

// Relative base so the built site works from any path (GitHub Pages project site, local file server).
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
  },
});
