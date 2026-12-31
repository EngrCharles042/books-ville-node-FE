export const Pagination = ({ page, isLast, onPrev, onNext }) => {
  if (page === 0 && isLast) return null;
  return (
    <div className="flex gap-3 justify-end mt-6 mb-2">
      <button
        type="button"
        onClick={onPrev}
        disabled={page === 0}
        className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-500 transition"
      >
        ← Previous
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-500 transition"
      >
        Next →
      </button>
    </div>
  );
};

export const GoBackButton = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black transition focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-1 py-1"
  >
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
    </svg>
    Go back
  </button>
);
