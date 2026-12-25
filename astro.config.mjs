import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isIndexable = process.env.PUBLIC_INDEXABLE !== 'false';

export default defineConfig({
  site: 'https://jichangking.com',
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
        return {
          ...item,
          lastmod: '2026-12-25',
          changefreq: item.url === 'https://jichangking.com/' ? 'daily' : 'weekly',
          priority:
            item.url === 'https://jichangking.com/'
              ? 1.0
              : /\/(recommend|ranking|pricing|coupons|reviews\/kexinyun|research\/performance|research\/stability|network\/iepl|clients|ai)\/$/.test(item.url)
                ? 0.9
                : 0.7,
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
