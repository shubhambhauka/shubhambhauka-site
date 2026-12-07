// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static build for GitHub Pages on the custom domain.
export default defineConfig({
  site: 'https://shubhambhauka.com',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  build: {
    format: 'directory',
    // Inline all CSS: one request per page, fastest first paint in in-app browsers.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/contact') && !page.includes('/404'),
    }),
  ],
});
