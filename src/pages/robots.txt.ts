import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/site-config';

export const GET: APIRoute = () => {
  const body = SITE_CONFIG.indexable
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /search/',
        '',
        `Sitemap: ${SITE_CONFIG.siteUrl}/sitemap-index.xml`,
      ].join('\n')
    : [
        '# Preview / Pre-review mode (indexable: false)',
        '# Switch to production with PUBLIC_INDEXABLE=true npm run build',
        'User-agent: *',
        'Disallow: /',
      ].join('\n');

  return new Response(body + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
