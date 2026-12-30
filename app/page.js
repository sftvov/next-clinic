import Breadcrumbs from '@/layouts/Breadcrumbs';
import Link from 'next/link';

const breadcrumbs = [
  { label: 'Главная', href: null },
];

export default function Home() {
  return(
    <>
      <Breadcrumbs items={breadcrumbs}/>
      <div className="wrapper">
        <div className="section">
          <ul className='flex flex-col items-start'>
            <li>
              <Link
                href={`/doctors/`}
                className="link p1"
              >
                Наши врачи
              </Link>
            </li>
            <li>
              <Link
                href={`/services/`}
                className="link p1"
              >
                Наши услуги
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
