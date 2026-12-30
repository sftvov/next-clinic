import Image from 'next/image';

export default function ServiceProfile({ service }) {
  return (
    <div className="section">
      <div className="container">
        <div className='c-4 md:c-8 lg:r-8 items-center'>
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
          <div className='lg:w-2/5 c-2' >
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
