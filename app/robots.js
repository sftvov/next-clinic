import { siteUrl } from '@/lib/site';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Страница поиска и отладочная страница не индексируются.
      disallow: ['/search', '/sql-test'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
