import { Link } from "react-router-dom";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

const formatPrice = (price) => {
  if (price === 0) return "FREE";
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return `₦${n.toLocaleString()}`;
};

export const BookDisplayCard = ({ book }) => {
  return (
    <article className="flex flex-col sm:flex-row gap-4 sm:gap-6 py-5 border-b border-zinc-200 last:border-b-0">
      <div className="w-32 sm:w-40 shrink-0 mx-auto sm:mx-0">
        <div className="aspect-[2/3] bg-gray-100 rounded-md overflow-hidden shadow-md">
          <img
            src={book?.bookCover || FALLBACK_COVER}
            onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
            alt={book?.bookTitle ? `${book.bookTitle} cover` : "Book cover"}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-800 line-clamp-2">
          {book?.bookTitle || "Untitled"}
        </h3>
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
        <Link
          to={`/user-dashboard/book-details/${book?.id}`}
          className="mt-4 self-start inline-block text-center text-white text-sm font-medium uppercase bg-green-500 hover:bg-green-600 transition px-6 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          View Book
        </Link>
      </div>
    </article>
  );
};
