import { useState } from "react";
import { ClipLoader } from "react-spinners";
import axios from "../api/axios.jsx";
import { useConfig } from "../hooks/useConfig.js";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

export const AlreadyPurchasedBooks = ({ alreadyPurchasedBooks = [], dep, onClose }) => {
  const [loading, setLoading] = useState(false);

  const handleRemoveAlreadyPurchased = async () => {
    const idList = alreadyPurchasedBooks.map((b) => b.id);
    setLoading(true);
    try {
      await axios.delete(`/cart/already-purchased?ids=${idList}`, useConfig());
      dep?.();
      onClose?.();
    } catch {
      /* swallow */
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg mx-auto flex flex-col px-6 md:px-10 py-8 md:py-11 rounded-xl w-full max-w-lg relative">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      )}

      <div className="text-center text-black text-xl md:text-2xl font-semibold mt-2">
        ALREADY PURCHASED
      </div>

      <p className="text-center text-sm text-neutral-600 mt-3">
        You already own the {alreadyPurchasedBooks.length === 1 ? "book" : "books"} below. Remove{" "}
        {alreadyPurchasedBooks.length === 1 ? "it" : "them"} to continue checkout.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-4 max-h-64 overflow-y-auto">
        {alreadyPurchasedBooks.map((book) => (
          <div key={book.id} className="flex flex-col items-center w-24">
            <div className="w-24 aspect-[2/3] bg-gray-100 rounded overflow-hidden">
              <img
                src={book.bookCover || FALLBACK_COVER}
                onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
                alt={book.bookTitle ? `${book.bookTitle} cover` : "Cover"}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-2 text-xs text-center text-neutral-700 line-clamp-2">
              {book.bookTitle}
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleRemoveAlreadyPurchased}
        disabled={loading}
        className="mt-6 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white text-sm font-semibold py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        {loading ? <ClipLoader color="#ffffff" size={18} /> : "Remove All to Proceed"}
      </button>
    </div>
  );
};
