import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../../../api/axios.jsx";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

const formatPrice = (price) => {
  if (price === 0) return "FREE";
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return `₦${n.toLocaleString()}`;
};

export const BookDisplayCard = ({
  book,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const enableStatus = (title, message, color) => {
    if (!setStatusTitle || !setStatusMessage || !setStatusColor || !handleStatus) return;
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const handleAddToCart = async () => {
    const userData = JSON.parse(localStorage.getItem("userData") || "null");
    if (!userData?.accessToken) {
      navigate("/login");
      return;
    }
    const body = new FormData();
    body.append("id", book?.id);
    setAdding(true);
    try {
      const res = await axios.post("/cart/addToCart", body, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      });
      if (res.data.responseMessage === "alreadyAdded") {
        enableStatus("Already in cart", "This book is already in your cart.", "bg-gray-500");
      } else {
        enableStatus("Added to Cart", "Book added to your cart.", "bg-green-600");
      }
    } catch {
      enableStatus("Oops!", "Couldn't add to cart. Please try again.", "bg-red-600");
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="flex flex-col sm:flex-row gap-4 sm:gap-6 py-5 border-b border-zinc-200 last:border-b-0">
      <Link
        to={`/user-dashboard/book-details/${book?.id}`}
        className="w-32 sm:w-40 shrink-0 mx-auto sm:mx-0 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-md"
      >
        <div className="aspect-[2/3] bg-gray-100 rounded-md overflow-hidden shadow-md">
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
          className="focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-800 line-clamp-2 hover:text-green-700 transition">
            {book?.bookTitle || "Untitled"}
          </h3>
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
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to={`/user-dashboard/book-details/${book?.id}`}
            className="inline-block text-center text-green-600 border-2 border-green-600 text-sm font-semibold uppercase px-5 py-2 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            View Book
          </Link>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={adding}
            className="inline-block text-white text-sm font-semibold uppercase bg-green-600 hover:bg-green-700 disabled:opacity-60 px-5 py-2 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {adding ? "Adding…" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
};
