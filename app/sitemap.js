import { getDoctorSlugs } from '@/lib/repositories/doctors';
import { getServiceSlugs } from '@/lib/repositories/services';
import { siteUrl } from '@/lib/site';

// Sitemap генерируется на этапе сборки из тех же данных, что и `generateStaticParams`
// профилей, поэтому список URL всегда совпадает с реально существующими страницами.
export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    { url: `${siteUrl}/`, priority: 1 },
    { url: `${siteUrl}/doctors`, priority: 0.8 },
    { url: `${siteUrl}/services`, priority: 0.8 },
  ];

  const doctorRoutes = getDoctorSlugs().map(({ slug }) => ({
    url: `${siteUrl}/doctors/${encodeURIComponent(slug)}`,
    priority: 0.6,
  }));

  const serviceRoutes = getServiceSlugs().map(({ slug }) => ({
    url: `${siteUrl}/services/${encodeURIComponent(slug)}`,
    priority: 0.6,
  }));

  return [...staticRoutes, ...doctorRoutes, ...serviceRoutes].map((route) => ({
    lastModified,
    changeFrequency: 'weekly',
    ...route,
  }));
}
