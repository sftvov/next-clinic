'use client';

export default function LoadMoreButton({ onLoadMore, step, total, visible, loading }) {
  if (visible >= total) return null;

  return (
    <div className="flex justify-center mt-4 md:mt-8">
      <button
        onClick={() => onLoadMore(step)}
        disabled={loading}
        className="disabled:opacity-50 btn-solid btn w-full max-w-md"
      >
        {loading ? 'Загрузка...' : `Показать ещё (${total - visible})`}
      </button>
    </div>
  );
}
