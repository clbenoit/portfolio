import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://clbenoit.github.io/portfolio',
  base: '/portfolio/',
  trailingSlash: 'always',
  outDir: './docs/dist',
  output: 'static',
  integrations: [
    react(),
    mdx(),
  ],
  vite: {
    server: {
      watch: {
        // Ignore the static build output (docs/dist) in dev: no HMR needed there,
        // and it spares inotify watchers (ENOSPC on hosts with a low limit).
        ignored: ['**/docs/dist/**'],
      },
    },
    optimizeDeps: {
      exclude: ['react/jsx-dev-runtime'],
    },
  },
});