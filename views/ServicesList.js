'use client';
import { useState } from 'react';
import { getServices } from '@/app/services/actions/getServices';
import LoadMoreButton from '@/components/LoadMoreButton';
import ServiceCard from '@/components/ServiceCard';

export default function ServicesList({ initialServices, total }) {
  const [services, setServices] = useState(initialServices);
  const [visible, setVisible] = useState(initialServices.length);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(12);
  const loadMore = async (step) => {
    setLoading(true);
    try {
      const newServices = await getServices(visible, step);
      setServices([...services, ...newServices]);
      setVisible(visible + newServices.length);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="section">
      <div className='container flex flex-col gap-8'>
        <h1 className="text-indigo t1 text-center">Наши услуги</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <LoadMoreButton onLoadMore={loadMore} step={step} total={total} visible={visible} loading={loading} />
      </div>
    </section>
  )
}
