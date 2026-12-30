import Breadcrumbs from '@/layouts/Breadcrumbs';
import ServiceProfile from '@/views/ServiceProfile';
import PriceList from '@/views/PriceList';
import { notFound } from 'next/navigation';
import {
  getServiceBySlug,
  getServiceSlugs,
  getServicePrices,
} from '@/lib/repositories/services';
import { normalizeSlug } from '@/lib/validation';

export async function generateStaticParams() {
  return getServiceSlugs().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const slug = normalizeSlug((await params).slug);
  const service = slug ? getServiceBySlug(slug) : null;

  if (!service) {
    return { title: 'Услуга не найдена' };
  }

  return {
    title: service.name,
    description: service.description || undefined,
    alternates: {
      canonical: `/services/${encodeURIComponent(slug)}`,
    },
    openGraph: {
      title: service.name,
      description: service.description || undefined,
    },
  };
}

export default async function ServicePage({ params }) {
  const slug = normalizeSlug((await params).slug);

  const service = slug ? getServiceBySlug(slug) : null;

  if (!service) {
    notFound();
  }

  const prices = getServicePrices(service.id);

  const breadcrumbs = [
    { label: 'Главная', href: '/' },
    { label: 'Услуги', href: '/services' },
    { label: service.name, href: null },
  ];

  return (    
    <>
      <Breadcrumbs items={breadcrumbs}/>
      <div className='wrapper'>
        <ServiceProfile service={service} />
        <PriceList prices={prices} />
      </div>
    </>
  )
}
