import { Link } from "react-router-dom";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

const formatPrice = (price) => {
  if (price === 0) return "FREE";
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return `₦${n.toLocaleString()}`;
};

export const BookRow = ({ book, actions }) => {
  return (
    <article className="flex flex-col sm:flex-row gap-4 sm:gap-6 py-5 border-b border-zinc-200 last:border-b-0">
      <Link
        to={`/user-dashboard/book-details/${book?.id}`}
        className="shrink-0 mx-auto sm:mx-0 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-md"
      >
        <div className="w-32 sm:w-40 aspect-[2/3] bg-gray-100 rounded-md overflow-hidden shadow-md">
          <img
            src={book?.bookCover || FALLBACK_COVER}
            onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
            alt={book?.bookTitle ? `${book.bookTitle} cover` : "Book cover"}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="flex-1 flex flex-col min-w-0">
        <Link
          to={`/user-dashboard/book-details/${book?.id}`}
          className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-800 line-clamp-2 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          {book?.bookTitle || "Untitled"}
        </Link>
        <p className="text-sm text-neutral-500 mt-1">by {book?.author || "Unknown"}</p>
        {book?.description && (
          <p className="text-sm text-black mt-3 line-clamp-3">{book.description}</p>
        )}
        {book?.genre && (
          <div className="text-xs text-neutral-500 mt-3 uppercase tracking-wide">
            {book.genre}
          </div>
        )}
        <div className="text-base font-bold text-neutral-800 mt-3">
          {formatPrice(book?.price)}
        </div>

        {actions && (
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            {actions}
          </div>
        )}
      </div>
    </article>
  );
};
