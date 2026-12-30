import SearchResults from '@/views/SearchResults';
import { searchDoctors, countSearchDoctors } from '@/lib/repositories/doctors';
import { searchServices, countSearchServices } from '@/lib/repositories/services';
import { normalizeSearchQuery } from '@/lib/validation';

export const metadata = {
  title: 'Поиск',
  description: 'Поиск врачей и услуг клиники.',
};

// Лимиты начальной выдачи кратны колонкам сетки в SearchResults
// и совпадают с шагом догрузки, поэтому offset = число уже показанных карточек.
const DOCTOR_LIMIT = 10;
const SERVICE_LIMIT = 6;

export default async function SearchPage({ searchParams }) {
  // Если searchParams нет — используем пустой объект
  const params = await searchParams || {};
  const query = normalizeSearchQuery(params.q);

  const doctors = query ? searchDoctors(query, { limit: DOCTOR_LIMIT }) : [];
  const doctorsTotal = query ? countSearchDoctors(query) : 0;
  const services = query ? searchServices(query, { limit: SERVICE_LIMIT }) : [];
  const servicesTotal = query ? countSearchServices(query) : 0;

  const hasResults = doctorsTotal > 0 || servicesTotal > 0;

  return (
    <section className="section">
      <div className="container">
        <h1 className="t1 text-indigo mb-6">
          Результаты поиска {query && `по запросу «${query}»`}
        </h1>

        {!query && (
          <p className="p1 text-muted">Введите запрос для поиска</p>
        )}

        {query && !hasResults && (
          <p className="p1 text-muted">Ничего не найдено по запросу «{query}»</p>
        )}

        {query && hasResults && (
          <SearchResults
            query={query}
            initialDoctors={doctors}
            doctorsTotal={doctorsTotal}
            initialServices={services}
            servicesTotal={servicesTotal}
          />
        )}
      </div>
    </section>
  );
}
