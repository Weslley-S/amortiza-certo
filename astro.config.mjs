import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const SITE_ORIGIN = 'https://amortizacerto.com.br';
const EXCLUDED_SITEMAP_PATHS = new Set([
  '/404',
  '/termos-de-uso',
  '/politica-de-privacidade',
]);

function normalizeSitemapUrl(rawUrl) {
  const parsed = new URL(rawUrl);
  let pathname = parsed.pathname;

  if (pathname === '/index.html') {
    pathname = '/';
  } else if (pathname.endsWith('/index.html')) {
    pathname = pathname.slice(0, -'/index.html'.length) || '/';
  } else if (pathname.endsWith('.html')) {
    pathname = pathname.slice(0, -'.html'.length) || '/';
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  return `${SITE_ORIGIN}${pathname}`;
}

export default defineConfig({
  site: SITE_ORIGIN,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  compressHTML: true,
  integrations: [
    preact(),
    tailwind(),
    sitemap({
      filter: (page) => {
        const normalized = normalizeSitemapUrl(page);
        const pathname = new URL(normalized).pathname;
        return !EXCLUDED_SITEMAP_PATHS.has(pathname);
      },
      serialize: (item) => {
        const cleanUrl = normalizeSitemapUrl(item.url);
        const pathname = new URL(cleanUrl).pathname;
        const isCalculatorPage = [
          '/',
          '/tabela-sac-vs-price',
          '/amortizar-prazo-ou-parcela',
          '/amortizar-com-fgts',
        ].includes(pathname);

        return {
          ...item,
          url: cleanUrl,
          lastmod: new Date().toISOString(),
          changefreq: isCalculatorPage ? 'weekly' : 'monthly',
          priority: pathname === '/' ? 1.0 : isCalculatorPage ? 0.9 : 0.5,
        };
      },
    }),
  ],
});
