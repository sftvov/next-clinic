import Breadcrumbs from '@/layouts/Breadcrumbs';
import DoctorsList from '@/views/DoctorsList';
import { getDoctors, countDoctors } from '@/lib/repositories/doctors';

export const metadata = {
  title: 'Врачи',
  description: 'Наши врачи: специальности, опыт и цены приёма.',
};

export default async function DoctorsPage() {
  const initialDoctors = getDoctors({ limit: 12 });
  const total = countDoctors();

  const breadcrumbs = [
    { label: 'Главная', href: '/' },
    { label: 'Врачи', href: null },
  ];

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <div className='wrapper'>
        <DoctorsList initialDoctors={initialDoctors} total={total} />
      </div>
    </>
  );
}
