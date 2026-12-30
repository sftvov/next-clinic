'use client';

import { useState } from 'react';
import { searchDoctors } from '@/app/search/actions/searchDoctors';
import { searchServices } from '@/app/search/actions/searchServices';
import DoctorCard from '@/components/DoctorCard';
import ServiceCard from '@/components/ServiceCard';
import LoadMoreButton from '@/components/LoadMoreButton';

// Шаг догрузки кратен числу колонок в сетке: врачи — 5, услуги — 3.
const DOCTOR_STEP = 10;
const SERVICE_STEP = 6;

export default function SearchResults({
  query,
  initialDoctors,
  doctorsTotal,
  initialServices,
  servicesTotal,
}) {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [services, setServices] = useState(initialServices);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);

  const loadMoreDoctors = async (count) => {
    setLoadingDoctors(true);
    try {
      const next = await searchDoctors(query, doctors.length, count);
      setDoctors((prev) => [...prev, ...next]);
    } catch (error) {
      console.error('Ошибка загрузки врачей:', error);
    } finally {
      setLoadingDoctors(false);
    }
  };

  const loadMoreServices = async (count) => {
    setLoadingServices(true);
    try {
      const next = await searchServices(query, services.length, count);
      setServices((prev) => [...prev, ...next]);
    } catch (error) {
      console.error('Ошибка загрузки услуг:', error);
    } finally {
      setLoadingServices(false);
    }
  };

  return (
    <div className="flex flex-col gap-16">
      {doctorsTotal > 0 && (
        <div className="flex flex-col gap-8">
          <h2 className="t2 text-indigo">Врачи ({doctorsTotal})</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} query={query} />
            ))}
          </div>
          <LoadMoreButton
            onLoadMore={loadMoreDoctors}
            step={DOCTOR_STEP}
            total={doctorsTotal}
            visible={doctors.length}
            loading={loadingDoctors}
          />
        </div>
      )}

      {servicesTotal > 0 && (
        <div className="flex flex-col gap-8">
          <h2 className="t2 text-indigo">Услуги ({servicesTotal})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} query={query} />
            ))}
          </div>
          <LoadMoreButton
            onLoadMore={loadMoreServices}
            step={SERVICE_STEP}
            total={servicesTotal}
            visible={services.length}
            loading={loadingServices}
          />
        </div>
      )}
    </div>
  );
}
