import { defineConfig } from 'astro/config';

// The deploy workflow passes the GitHub Pages address (a github.io project path, or a custom
// domain once one is set in the repo's Pages settings). Locally the site runs at /.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'http://localhost:4321',
  base: process.env.SITE_BASE_PATH || '/',
  trailingSlash: 'always',
});
