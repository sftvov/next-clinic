import Breadcrumbs from '@/layouts/Breadcrumbs';
import ServicesList from '@/views/ServicesList';
import { getServices, countServices } from '@/lib/repositories/services';

export const metadata = {
  title: 'Услуги',
  description: 'Каталог медицинских услуг клиники с актуальными ценами.',
};

export default async function ServicesPage() {
  const initialServices = getServices({ limit: 12 });
  const total = countServices();

  const breadcrumbs = [
    { label: 'Главная', href: '/' },
    { label: 'Услуги', href: null },
  ];

  return (
    <>
      <Breadcrumbs items={breadcrumbs}/>      
      <div className='wrapper'>
        <ServicesList initialServices={initialServices} total={total} />
      </div>
    </>
  );
}
