export const DownloadBookModal = ({ bookTitle, loading, onCancel, onContinue }) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-neutral-800">
          Download book
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="p-1 -m-1 text-gray-400 hover:text-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col items-center my-8">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3M4 6h16M5 6v14a2 2 0 002 2h10a2 2 0 002-2V6" />
          </svg>
        </div>
        <p className="text-center text-sm text-gray-700 max-w-xs">
          {bookTitle ? (
            <>
              Download <span className="font-semibold">{bookTitle}</span> as a PDF?
            </>
          ) : (
            "Download this book as a PDF?"
          )}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="flex-1 px-4 py-3 text-sm font-medium uppercase tracking-wide text-red-500 border border-red-500 rounded-md hover:bg-red-500 hover:text-white disabled:opacity-60 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onContinue}
          disabled={loading}
          className="flex-1 px-4 py-3 text-sm font-medium uppercase tracking-wide text-white bg-green-500 hover:bg-green-600 disabled:opacity-60 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          {loading ? "Downloading…" : "Download"}
        </button>
      </div>
    </div>
  );
};
