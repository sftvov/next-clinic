import Link from 'next/link';
import Search from '@/components/Search';

export default function Header() {
  return (
    <header className="py-4 bg-white sticky top-0 z-2">
      <div className="container r-4 justify-between items-center">
        {/* Логотип */}
        <Link href="/" className="transition-colors duration-300 text-indigo t2 hover:text-ruby">
          Клиника
        </Link>

        {/* Навигация */}
        <nav className="r-4 md:r-6 items-center">
          <Link href="/doctors" className="transition-colors duration-300 text-muted hover:text-ruby p2">
            Врачи
          </Link>
          <Link href="/services" className="transition-colors duration-300 text-muted hover:text-ruby p2">
            Услуги
          </Link>
        </nav>

        {/* Поиск (клиентский компонент) */}
        <Search />
      </div>
    </header>
  );
}