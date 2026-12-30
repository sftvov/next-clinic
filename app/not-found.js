import { Link } from 'next-view-transitions';

export const metadata = {
  title: 'Страница не найдена',
};

export default function NotFound() {
  return (
    <div className="section py-16 flex flex-col items-center text-center gap-6">
      <p className="a1">404</p>
      <h1 className="t2 text-navy">Страница не найдена</h1>
      <p className="p1 text-gray-600 max-w-xl">
        Возможно, страница была удалена или вы указали неверный адрес.
      </p>
      <Link href="/" className="btn-solid">
        На главную
      </Link>
    </div>
  );
}
