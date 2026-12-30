import Breadcrumbs from '@/layouts/Breadcrumbs';
import DoctorProfile from '@/views/DoctorProfile';
import PriceList from '@/views/PriceList';
import { notFound } from 'next/navigation';
import {
  getDoctorBySlug,
  getDoctorSlugs,
  getDoctorPrices,
} from '@/lib/repositories/doctors';
import { normalizeSlug } from '@/lib/validation';

export async function generateStaticParams() {
  return getDoctorSlugs().map((doctor) => ({
    slug: doctor.slug,
  }));
}

export async function generateMetadata({ params }) {
  const slug = normalizeSlug((await params).slug);
  const doctor = slug ? getDoctorBySlug(slug) : null;

  if (!doctor) {
    return { title: 'Врач не найден' };
  }

  const description = [
    doctor.specialties,
    doctor.career_start_year ? `Стаж с ${doctor.career_start_year} года` : null,
  ]
    .filter(Boolean)
    .join('. ');

  return {
    title: doctor.name,
    description: description || undefined,
    alternates: {
      canonical: `/doctors/${encodeURIComponent(slug)}`,
    },
    openGraph: {
      title: doctor.name,
      description: description || undefined,
    },
  };
}

export default async function DoctorPage({ params }) {
  const slug = normalizeSlug((await params).slug);

  const doctor = slug ? getDoctorBySlug(slug) : null;

  if (!doctor) {
    notFound();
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
