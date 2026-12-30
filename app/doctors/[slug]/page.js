import Breadcrumbs from '@/layouts/Breadcrumbs';
import DoctorProfile from '@/views/DoctorProfile';
import PriceList from '@/views/PriceList';
import {
  getDoctorBySlug,
  getDoctorSlugs,
  getDoctorPrices,
} from '@/lib/repositories/doctors';

export async function generateStaticParams() {
  return getDoctorSlugs().map((doctor) => ({
    slug: doctor.slug,
  }));
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;

  const doctor = getDoctorBySlug(slug);

  if (!doctor) {
    return <div>Врач не найден</div>;
  }

  const prices = getDoctorPrices(doctor.id);

  const breadcrumbs = [
    { label: 'Главная', href: '/' },
    { label: 'Врачи', href: '/doctors' },
    { label: doctor.name, href: null },
  ];

  return (
    <>
      <Breadcrumbs items={breadcrumbs}/>
      <div className='wrapper'>
        <DoctorProfile doctor={doctor} />
        <PriceList prices={prices} />
      </div>
    </>
  );
}
