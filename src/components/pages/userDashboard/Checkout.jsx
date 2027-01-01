import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "react-modal";
import axios from "../../../api/axios.jsx";
import { useConfig } from "../../../hooks/useConfig.js";
import { CheckoutPayment } from "../../payment/CheckoutPayment.jsx";
import { AlreadyPurchasedBooks } from "../../../utils/AlreadyPurchasedBooks.jsx";
import { BookCard } from "../landing/BookCard.jsx";
import { GoBackButton } from "./Pagination.jsx";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='14'%3ENo cover%3C/text%3E%3C/svg%3E";

const centeredModalStyle = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1rem",
  },
  content: {
    position: "relative",
    inset: "auto",
    top: "auto",
    left: "auto",
    right: "auto",
    bottom: "auto",
    width: "100%",
    maxWidth: "36rem",
    background: "transparent",
    border: "none",
    padding: 0,
    overflow: "visible",
  },
};

const formatPrice = (p) => `₦${Number(p || 0).toLocaleString()}`;

export const Checkout = ({
  recommended,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [cart, setCart] = useState([]);
  const [cartStatus, setCartStatus] = useState("loading");
  const [totalPrice, setTotalPrice] = useState(0);
  const [alreadyPurchased, setAlreadyPurchased] = useState([]);
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [isAlreadyOpen, setIsAlreadyOpen] = useState(false);
  const [dep, setDep] = useState(false);
  const toggleDep = () => setDep((v) => !v);

  useEffect(() => {
    let cancelled = false;
    setCartStatus("loading");
    axios
      .get("/cart", useConfig())
      .then((res) => {
        if (cancelled) return;
        const items = res.data?.responseData ?? [];
        setCart(items);
        setTotalPrice(items.reduce((sum, b) => sum + (b.price || 0), 0));
        setCartStatus("ready");
      })
      .catch(() => !cancelled && setCartStatus("error"));
    return () => {
      cancelled = true;
    };
  }, [dep]);

  useEffect(() => {
    let cancelled = false;
    axios
      .get("/cart/already-purchased", useConfig())
      .then((res) => {
        if (cancelled) return;
        const list = res.data?.responseData ?? [];
        setAlreadyPurchased(list);
        setIsAlreadyOpen(list.length > 0);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [dep]);

  const handleRemoveFromCart = async (id) => {
    try {
      await axios.delete(`/cart/removeFromCart/${id}`, useConfig());
      toggleDep();
      enableStatus("Removed", "Book removed from your cart.", "bg-neutral-700");
    } catch {
      enableStatus("Oops!", "Couldn't remove item. Try again.", "bg-red-600");
    }
  };

  const handleAddToCart = async (id) => {
    const formData = new FormData();
    formData.append("id", id);
    try {
      const res = await axios.post("/cart/addToCart", formData, useConfig());
      if (res.data.responseMessage === "alreadyAdded") {
        enableStatus("Already in cart", "That book is already in your cart.", "bg-gray-500");
      } else {
        enableStatus("Added", "Book added to your cart.", "bg-green-600");
        toggleDep();
      }
    } catch {
      enableStatus("Oops!", "Something went wrong. Try again.", "bg-red-600");
    }
  };

  if (cartStatus === "loading") {
    return (
      <div className="container mx-auto max-w-6xl px-4 lg:px-6 py-6 md:py-10">
        <GoBackButton onClick={() => navigate(-1)} />
        <div className="mt-8 grid md:grid-cols-[1fr_20rem] gap-6 animate-pulse">
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-20 h-28 bg-gray-200 rounded" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 w-3/4 rounded" />
                  <div className="h-3 bg-gray-200 w-1/2 rounded" />
                </div>
              </div>
            ))}
          </div>
          <div className="h-60 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 lg:px-6 py-6 md:py-10">
      <GoBackButton onClick={() => navigate(-1)} />

      <h1 className="mt-6 text-2xl md:text-3xl font-semibold text-black">
        Your Cart ({cart.length})
      </h1>

      {cart.length === 0 ? (
        <div className="mt-10 border border-dashed border-gray-300 rounded-lg py-14 flex flex-col items-center text-center">
          <div className="text-neutral-700 text-lg font-medium">Your cart is empty</div>
          <p className="text-neutral-500 text-sm mt-2">Browse the catalogue to add books.</p>
          <Link
            to="/user-dashboard/categories"
            className="mt-5 inline-flex items-center px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_22rem] gap-6 lg:gap-10">
          <div className="flex flex-col">
            <ul className="divide-y divide-gray-200">
              {cart.map((book) => (
                <li key={book.id} className="flex items-start gap-4 py-4">
                  <Link
                    to={`/user-dashboard/book-details/${book.id}`}
                    className="shrink-0 w-20 sm:w-24 aspect-[2/3] bg-gray-100 rounded overflow-hidden"
                  >
                    <img
                      src={book.bookCover || FALLBACK_COVER}
                      onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
                      alt={book.bookTitle ? `${book.bookTitle} cover` : "Cover"}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/user-dashboard/book-details/${book.id}`}
                      className="block text-neutral-800 text-base font-semibold hover:text-green-700 transition truncate"
                    >
                      {book.bookTitle}
                    </Link>
                    <div className="text-neutral-500 text-sm mt-1 truncate">
                      by {book.author}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFromCart(book.id)}
                      className="mt-2 text-sm font-medium text-red-500 hover:text-red-700 transition focus:outline-none focus:ring-2 focus:ring-red-400 rounded"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="text-base font-medium text-black whitespace-nowrap">
                    {formatPrice(book.price)}
                  </div>
                </li>
              ))}
            </ul>

            <Link
              to="/user-dashboard/categories"
              className="mt-4 text-sm font-semibold text-green-600 hover:text-green-700 self-start focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
            >
              CONTINUE SHOPPING
            </Link>
          </div>

          <aside className="border border-green-500 bg-white rounded-lg p-6 h-fit lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-black tracking-wide">Order Summary</h2>

            <ul className="mt-5 space-y-3">
              {cart.map((book) => (
                <li key={book.id} className="flex items-start justify-between gap-3 text-sm">
                  <span className="text-neutral-700 line-clamp-1">{book.bookTitle}</span>
                  <span className="text-black font-medium whitespace-nowrap">
                    {formatPrice(book.price)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="h-px bg-gray-200 my-4" />

            <div className="flex items-center justify-between text-base">
              <span className="font-semibold text-green-600">Total</span>
              <span className="font-bold text-black">{formatPrice(totalPrice)}</span>
            </div>

            <button
              type="button"
              onClick={() => setIsPayOpen(true)}
              className="mt-6 w-full px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Checkout
            </button>
          </aside>
        </div>
      )}

      {recommended && recommended.length > 0 && (
        <section className="mt-16">
          <h2 className="text-center text-2xl font-semibold text-black">You might also like</h2>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {recommended.slice(0, 4).map((book) => (
              <BookCard
                key={book.id}
                bookId={book.id}
                image={book.bookCover}
                name={book.bookTitle}
                author={book.author}
                price={book.price}
                handleStatus={handleStatus}
                setStatusTitle={setStatusTitle}
                setStatusMessage={setStatusMessage}
                setStatusColor={setStatusColor}
              />
            ))}
          </div>
        </section>
      )}

      <Modal
        isOpen={isPayOpen}
        onRequestClose={() => setIsPayOpen(false)}
        ariaHideApp={false}
        style={centeredModalStyle}
      >
        <CheckoutPayment
          handleBuy={() => setIsPayOpen(false)}
          handleStatus={handleStatus}
          setStatusTitle={setStatusTitle}
          setStatusMessage={setStatusMessage}
          setStatusColor={setStatusColor}
          books={cart}
          totalPrice={totalPrice}
          dep={toggleDep}
        />
      </Modal>

      <Modal
        isOpen={isAlreadyOpen}
        onRequestClose={() => setIsAlreadyOpen(false)}
        ariaHideApp={false}
        style={centeredModalStyle}
      >
        <AlreadyPurchasedBooks
          alreadyPurchasedBooks={alreadyPurchased}
          dep={toggleDep}
          onClose={() => setIsAlreadyOpen(false)}
        />
      </Modal>
    </div>
  );
};
