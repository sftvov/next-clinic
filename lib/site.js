// Единый источник базовых данных сайта для метаданных, sitemap и robots.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
).replace(/\/$/, '');

export const siteName = 'Клиника';

export const siteDescription =
  'Медицинская клиника: запись к врачам, каталог специальностей и услуг, актуальные цены.';
