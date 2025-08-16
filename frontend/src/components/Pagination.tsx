import React from "react";

export default function Pagination({
  page,
  pages,
  onPrev,
  onNext,
}: {
  page: number;
  pages: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
        onClick={onPrev}
        disabled={page <= 1}
      >
        Назад
      </button>
      <span className="text-sm text-gray-700">
        Страница <strong>{page}</strong> из <strong>{pages}</strong>
      </span>
      <button
        className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
        onClick={onNext}
        disabled={page >= pages}
      >
        Вперед
      </button>
    </div>
  );
}
