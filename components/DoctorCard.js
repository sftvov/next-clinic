import Link from 'next/link';
import Image from 'next/image';

export default function DoctorCard({ doctor }) {
  return (
    <article
      id={`doctor-${doctor.id}`}
      className="transition-shadow duration-300 flex flex-col gap-2 xs:gap-4 bg-white rounded-xl p-2 md:p-4 shadow-md hover:shadow-lg scroll-mt-4"
    >

      <div className="relative w-full aspect-2/3 rounded-lg overflow-hidden">
        <Image
          src={`/img/doctors/${doctor.id}/profile@0.4x.webp`}
          alt={doctor.name}
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className='flex flex-col flex-1'>
        <h2 className="text-indigo t3">
          {doctor.name}
        </h2>

        <div className='mt-auto'>
          <p className="text-muted p2">
            {doctor.specialties || 'Специальность не указана'}
          </p>

          {doctor.price_from && (
            <p className="text-burgundy t3">
              от {doctor.price_from.toLocaleString()} ₽
            </p>
          )}

          <Link
            href={`/doctors/${doctor.slug}`}
            className="btn-solid btn block mt-2"
          >
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}
