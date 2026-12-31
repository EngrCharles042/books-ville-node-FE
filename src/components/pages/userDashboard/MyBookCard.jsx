import { Link } from "react-router-dom";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

export const MyBookCard = ({ bookId, image, name, author }) => {
  const content = (
    <>
      <div className="aspect-[2/3] bg-gray-100 overflow-hidden rounded-xl">
        <img
          loading="lazy"
          src={image || FALLBACK_COVER}
          onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
          className="w-full h-full object-cover transition group-hover:scale-[1.02]"
          alt={name ? `${name} cover` : "Book cover"}
        />
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <div className="text-black text-base md:text-lg font-semibold line-clamp-2">
          {name || "Untitled"}
        </div>
        <div className="text-neutral-600 text-sm md:text-base line-clamp-1">
          {author || "Unknown author"}
        </div>
      </div>
    </>
  );

  if (!bookId) return <div className="flex flex-col">{content}</div>;

  return (
    <Link
      to={`/user-dashboard/book-details/${bookId}`}
      className="group flex flex-col rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
    >
      {content}
    </Link>
  );
};
