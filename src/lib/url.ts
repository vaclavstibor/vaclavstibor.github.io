/**
 * URL helpers that respect the deploy base path.
 *
 * On GitHub Pages a project site lives under /<repository>/, on a custom
 * domain under /. Astro exposes the active base as BASE_URL; every internal
 * link and asset path on the site goes through withBase() so the same code
 * works in both places.
 */
const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Site-relative path → path under the deploy base, e.g. 'papers/x/' → '/repo/papers/x/'. */
export function withBase(path = ''): string {
  return BASE + path.replace(/^\/+/, '');
}

/** Site-relative path → absolute URL, for canonical links, Open Graph and sitemaps. */
export function absoluteUrl(path = ''): string {
  return new URL(withBase(path), import.meta.env.SITE).href;
}
