import Link from 'next/link';
import Image from 'next/image';
import Highlight from '@/components/Highlight';

export default function ServiceCard({ service, query }) {
  return (
    <article
      id={`service-${service.id}`}
      className="scroll-mt-4 duration-300 transition-shadow flex flex-col gap-4 bg-white rounded-xl p-4 shadow-md hover:shadow-lg"
    >
      {/* Картинка (квадратная, слева) */}
      <div className="relative overflow-hidden w-full aspect-3/2 rounded-lg">
        <Image
          className="object-cover"
          src={`/img/services/${service.id}/service.png`}
          alt={service.name}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>

      {/* Контент */}
      <div className="flex flex-col flex-1">
        <h2 className="text-indigo t3">
          <Link href={`/services/${service.slug}`} className="hover:text-ruby transition-colors">
            <Highlight text={service.name} query={query} />
          </Link>
        </h2>

        <div className="mt-auto">
          {service.price_from && (
            <p className="text-burgundy t3">
              от {service.price_from.toLocaleString()} ₽
            </p>
          )}

          <Link
            href={`/services/${service.slug}`}
            className="btn-solid btn block mt-2"
          >
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}
