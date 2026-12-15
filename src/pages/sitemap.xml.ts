import type { APIRoute } from 'astro';
import { publications } from '../data/publications';
import { hasPage, pagePath } from '../lib/publications';
import { absoluteUrl } from '../lib/url';

/** sitemap.xml: the home page, every entry page and every PDF hosted here. */
export const GET: APIRoute = () => {
  const paths = ['', ...publications.filter(hasPage).flatMap((p) => [pagePath(p), ...(p.pdf ? [p.pdf] : [])])];
  const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
