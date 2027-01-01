import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../api/axios.jsx";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

const formatPrice = (price) => {
  if (price === 0) return "FREE";
  const n = Number(price);
  if (Number.isNaN(n)) return "₦ —";
  return `₦${n.toLocaleString()}`;
};

export const BookCard = ({
  bookId,
  image,
  name,
  author,
  price,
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

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const userData = JSON.parse(localStorage.getItem("userData") || "null");
    if (!userData?.accessToken) {
      navigate("/login");
      return;
    }

    const body = new FormData();
    body.append("id", bookId);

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

  const target = bookId ? `/user-dashboard/book-details/${bookId}` : "/login";

  return (
    <div className="group flex flex-col rounded-xl overflow-hidden bg-white transition hover:shadow-lg hover:-translate-y-0.5">
      <Link
        to={target}
        className="block focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-t-xl"
      >
        <div className="aspect-[2/3] bg-gray-100 overflow-hidden">
          <img
            loading="lazy"
            src={image || FALLBACK_COVER}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_COVER;
            }}
            className="w-full h-full object-cover transition group-hover:scale-[1.02]"
            alt={name ? `${name} cover` : "Book cover"}
          />
        </div>
      </Link>

      <div className="p-3 flex flex-col gap-1">
        <Link
          to={target}
          className="block focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          <div className="text-black text-base md:text-lg font-semibold line-clamp-2">
            {name || "Untitled"}
          </div>
          <div className="text-neutral-600 text-sm md:text-base line-clamp-1">
            {author || "Unknown author"}
          </div>
          <div className="text-black text-base md:text-lg font-medium mt-1">
            {formatPrice(price)}
          </div>
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
          className="mt-3 inline-flex justify-center items-center text-white text-sm font-semibold uppercase tracking-wide bg-green-600 hover:bg-green-700 disabled:opacity-60 px-4 py-2.5 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          {adding ? "Adding…" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};
