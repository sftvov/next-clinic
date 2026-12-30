'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { getDoctors } from '@/app/doctors/actions/getDoctors';
import DoctorCard from '@/components/DoctorCard';
import LoadMoreButton from '@/components/LoadMoreButton';

const WIDE_WIDTH = 1280;

function subscribeToResize(callback) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getWindowWidth() {
  return window.innerWidth;
}

// На сервере ширина неизвестна — считаем узким экраном, чтобы не было рассинхрона гидратации.
function getServerWidth() {
  return 0;
}

export default function DoctorsList({ initialDoctors, total }) {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [visible, setVisible] = useState(initialDoctors.length);
  const [loading, setLoading] = useState(false);
  const autoLoaded = useRef(false);

  const width = useSyncExternalStore(subscribeToResize, getWindowWidth, getServerWidth);
  const step = width >= WIDE_WIDTH ? 15 : 12;

  const loadMore = async (count) => {
    setLoading(true);
    try {
      const newDoctors = await getDoctors(visible, count);
      setDoctors((prev) => [...prev, ...newDoctors]);
      setVisible((prev) => prev + newDoctors.length);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (width < WIDE_WIDTH || autoLoaded.current) return;
    autoLoaded.current = true;
    let cancelled = false;
    getDoctors(visible, 3)
      .then((newDoctors) => {
        if (cancelled) return;
        setDoctors((prev) => [...prev, ...newDoctors]);
        setVisible((prev) => prev + newDoctors.length);
      })
      .catch((error) => console.error('Ошибка догрузки:', error));
    return () => {
      cancelled = true;
    };
  }, [width, visible]);

  return (
    <section className="section">
      <div className="flex flex-col gap-8">
        <h1 className="text-indigo t1 text-center">Наши врачи</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {visible < total && <LoadMoreButton onLoadMore={loadMore} step={step} total={total} visible={visible} loading={loading} containerClass="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4" wrapperClass="col-span-2 sm:col-start-2 sm:col-span-1 lg:col-start-2 lg:col-span-2 xl:col-start-3 xl:col-span-1 px-2 md:px-4" />}
      </div>
    </section>
  );
}
