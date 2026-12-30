import Breadcrumbs from '@/layouts/Breadcrumbs';
import ServiceProfile from '@/views/ServiceProfile';
import PriceList from '@/views/PriceList';
import {
  getServiceBySlug,
  getServiceSlugs,
  getServicePrices,
} from '@/lib/repositories/services';

export async function generateStaticParams() {
  return getServiceSlugs().map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({ params }) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    return <div>Услуга не найдена</div>;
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
