import DoctorCard from '@/components/DoctorCard';
import ServiceCard from '@/components/ServiceCard';
import { searchDoctors } from '@/lib/repositories/doctors';
import { searchServices } from '@/lib/repositories/services';
import { normalizeSearchQuery } from '@/lib/validation';

export const metadata = {
  title: 'Поиск',
  description: 'Поиск врачей и услуг клиники.',
};

export default async function SearchPage({ searchParams }) {
  // Если searchParams нет — используем пустой объект
  const params = await searchParams || {};
  const query = normalizeSearchQuery(params.q);

  const doctors = query ? searchDoctors(query) : [];
  const services = query ? searchServices(query) : [];

  const hasResults = doctors.length > 0 || services.length > 0;

  return (
    <div className="section py-8">
      <h1 className="t1 text-navy mb-6">
        Результаты поиска {query && `по запросу «${query}»`}
      </h1>

      {!query && (
        <p className="p1 text-gray-500">Введите запрос для поиска</p>
      )}

      {query && !hasResults && (
        <p className="p1 text-gray-500">Ничего не найдено по запросу «{query}»</p>
      )}

      {/* Врачи */}
      {doctors.length > 0 && (
        <div className="mb-12">
          <h2 className="t2 text-navy mb-4">Врачи ({doctors.length})</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      )}

      {/* Услуги */}
      {services.length > 0 && (
        <div>
          <h2 className="t2 text-navy mb-4">Услуги ({services.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
