import Image from 'next/image';

export default function ServiceProfile({ service }) {
  return (
    <div className="section">
      <div className="container">
        <div className='flex flex-col lg:flex-row items-center gap-4 md:gap-8'>
          <div className="lg:w-3/5 flex justify-center">
            <div className="relative w-full aspect-3/2 rounded-2xl overflow-hidden shadow-lg">
              <Image
                className="object-cover"
                src={`/img/services/${service.id}/service.png`}
                alt={service.name}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                priority
              />
            </div>
          </div>
          <div className='lg:w-2/5 flex flex-col gap-2' >
            <h1 className="text-indigo t2">
              {service.name}
            </h1>
            <p className='p1'>
              {service.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
