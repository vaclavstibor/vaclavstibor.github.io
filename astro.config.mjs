// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/site.config.ts';

/*
 * Where the site is served from.
 *
 * In GitHub Actions, SITE_URL and BASE_PATH come from the repository's Pages
 * settings (see .github/workflows/deploy.yml), so the build is correct for
 *   https://<user>.github.io/<repository>/   (base /<repository>)
 *   https://<user>.github.io/                (base /)
 *   a custom domain such as https://vaclavstibor.com  (base /)
 * without any change here. Elsewhere, `url` in src/site.config.ts is used.
 */
const siteUrl = process.env.SITE_URL || site.url || 'http://localhost:4321';
const basePath = process.env.BASE_PATH || '/';

/** Prints the placeholders that are still empty in src/site.config.ts after each build. */
const placeholderReport = {
  name: 'placeholder-report',
  hooks: {
    /** @param {{ logger: import('astro').AstroIntegrationLogger }} options */
    'astro:build:done': ({ logger }) => {
      const missing = Object.entries(site.contact)
        .filter(([, value]) => !value.trim())
        .map(([key]) => `contact.${key}`);
      if (!site.url && !process.env.SITE_URL) missing.unshift('url');
      if (missing.length) {
        logger.warn(`Placeholders not filled in yet in src/site.config.ts: ${missing.join(', ')}`);
      }
    },
  },
};

export default defineConfig({
  site: siteUrl,
  base: basePath,
  build: {
    // /papers/<slug>/index.html, so pages work at /papers/<slug>/ on any static host.
    format: 'directory',
  },
  devToolbar: { enabled: false },
  integrations: [placeholderReport],
});
