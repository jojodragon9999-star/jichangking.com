import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isIndexable = process.env.PUBLIC_INDEXABLE !== 'false';
const SITE_URL = 'https://jingangking.com';

const S_PLUS_PILLAR_RE =
  /\/(recommend|ranking|pricing|coupons|reviews\/kexinyun|research\/performance|research\/stability|network\/iepl|clients|ai)\/$/;
const HIGH_HUB_OR_TOOL_RE =
  /\/(brands|reviews|research|network|tutorials|tools|ai\/tools|ai\/short-drama|resources|software)(\/[^/]+)?\/$/;

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search'),
      serialize(item) {
        const url = item.url;
        let priority = 0.7;
        let changefreq = 'weekly';

        if (url === `${SITE_URL}/`) {
          priority = 1.0;
          changefreq = 'daily';
        } else if (S_PLUS_PILLAR_RE.test(url)) {
          priority = 0.95;
          changefreq = 'weekly';
        } else if (url.startsWith(`${SITE_URL}/tools/`) || url.startsWith(`${SITE_URL}/brands/`)) {
          priority = 0.85;
          changefreq = 'weekly';
        } else if (HIGH_HUB_OR_TOOL_RE.test(url)) {
          priority = 0.8;
          changefreq = 'weekly';
        } else if (url.endsWith('/about/') || url.endsWith('/privacy/') || url.endsWith('/sitemap/')) {
          priority = 0.5;
          changefreq = 'monthly';
        }

        return {
          ...item,
          lastmod: '2026-12-25T13:45:00+08:00',
          changefreq,
          priority,
        };
      },
    }),
  ],
  vite: {
    define: {
      'import.meta.env.SITE_INDEXABLE': JSON.stringify(isIndexable),
    },
  },
});
