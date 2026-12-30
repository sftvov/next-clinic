import Link from 'next/link';

export const metadata = {
  title: 'Страница не найдена',
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container flex flex-col items-center text-center gap-6">
        <p className="a1">404</p>
        <h1 className="t2 text-indigo">Страница не найдена</h1>
        <p className="p1 text-muted max-w-xl">
          Возможно, страница была удалена или вы указали неверный адрес.
        </p>
        <Link href="/" className="btn-solid btn">
          На главную
        </Link>
      </div>
    </section>
  );
}
