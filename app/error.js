'use client';

export default function Error({ error, reset }) {
  return (
    <div className="section py-16 flex flex-col items-center text-center gap-6">
      <h1 className="t2 text-navy">Что-то пошло не так</h1>
      <p className="p1 text-gray-600 max-w-xl">
        Произошла непредвиденная ошибка. Попробуйте обновить страницу или вернуться позже.
      </p>
      <button type="button" onClick={reset} className="btn-solid">
        Попробовать снова
      </button>
    </div>
  );
}
