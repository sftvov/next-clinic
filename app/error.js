'use client';

export default function Error({ error, reset }) {
  return (
    <section className="section">
      <div className="container flex flex-col items-center text-center gap-6">
        <h1 className="t2 text-indigo">Что-то пошло не так</h1>
        <p className="p1 text-muted max-w-xl">
          Произошла непредвиденная ошибка. Попробуйте обновить страницу или вернуться позже.
        </p>
        <button type="button" onClick={reset} className="btn-solid btn">
          Попробовать снова
        </button>
      </div>
    </section>
  );
}
