import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "react-modal";
import axios from "../../api/axios.jsx";
import { useData } from "../../hooks/useData.js";
import { Rating } from "../../utils/Rating.jsx";
import { Rate } from "../../utils/Rate.jsx";
import { RateCard } from "../../utils/RateCard.jsx";
import { DownloadAndReadOnline } from "../../utils/DownloadAndReadOnline.jsx";
import { PaymentOptions } from "../payment/PaymentOptions.jsx";
import { GoBackButton } from "./userDashboard/Pagination.jsx";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

const formatPrice = (price) => {
  if (price === 0) return "FREE";
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return `₦${n.toLocaleString()}`;
};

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

export const BookDetails = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { userData, subscription } = useData();

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [viewedBook, setViewedBook] = useState(null);
  const [bookStatus, setBookStatus] = useState("loading");
  const [rates, setRates] = useState([]);
  const [ratesStatus, setRatesStatus] = useState("loading");
  const [dep, setDep] = useState(false);
  const [rateDep, setRateDep] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  const [showRateForm, setShowRateForm] = useState(false);
  const [myRating, setMyRating] = useState(0);
  const [review, setReview] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);

  useEffect(() => {
    if (!userData?.accessToken) {
      navigate("/login");
      return;
    }
    let cancelled = false;
    setBookStatus("loading");
    axios
      .get(`/book/get-book/${id}`, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      })
      .then((res) => {
        if (cancelled) return;
        setViewedBook(res.data.responseData);
        setBookStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setBookStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [id, dep, userData?.accessToken, navigate]);

  useEffect(() => {
    if (!userData?.accessToken) return;
    let cancelled = false;
    setRatesStatus("loading");
    axios
      .get(`/ratings/${id}`, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      })
      .then((res) => {
        if (cancelled) return;
        setRates(res.data?.responseData?.content ?? []);
        setRatesStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setRatesStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [id, rateDep, userData?.accessToken]);

  const handleAddToCart = async () => {
    const body = new FormData();
    body.append("id", id);
    try {
      const res = await axios.post("/cart/addToCart", body, {
        headers: { Authorization: `Bearer ${userData?.accessToken}` },
      });
      if (res.data.responseMessage === "alreadyAdded") {
        enableStatus(
          "Already in cart",
          "This book is already in your cart.",
          "bg-gray-500",
        );
      } else {
        enableStatus(
          "Added to Cart",
          "Book added to your cart.",
          "bg-green-600",
        );
      }
    } catch {
      enableStatus(
        "Oops!",
        "Couldn't add to cart. Please try again.",
        "bg-red-600",
      );
    }
  };

  const handleSaveBook = async () => {
    try {
      const res = await axios.get(`/book/save/${id}`, {
        headers: { Authorization: `Bearer ${userData?.accessToken}` },
      });
      if (res.data.responseMessage === "alreadySaved") {
        enableStatus(
          "Already saved",
          "This book is already in your saved list.",
          "bg-gray-500",
        );
      } else {
        enableStatus(
          "Saved",
          "Book added to your saved list.",
          "bg-green-600",
        );
      }
    } catch {
      enableStatus(
        "Oops!",
        "Couldn't save this book. Please try again.",
        "bg-red-600",
      );
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!myRating) {
      enableStatus("Pick a rating", "Choose 1-5 stars first.", "bg-red-600");
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await axios.post(
        `/ratings/rate/${id}`,
        { rating: String(myRating), review },
        { headers: { Authorization: `Bearer ${userData?.accessToken}` } },
      );
      enableStatus(
        "Review submitted",
        res.data.responseMessage || "Thanks for your rating.",
        "bg-green-600",
      );
      setMyRating(0);
      setReview("");
      setShowRateForm(false);
      setRateDep((v) => !v);
      setDep((v) => !v);
    } catch {
      enableStatus(
        "Oops!",
        "Couldn't submit your review. Please try again.",
        "bg-red-600",
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  if (bookStatus === "loading") {
    return (
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 py-10">
        <GoBackButton onClick={() => navigate(-1)} />
        <div className="mt-8 flex flex-col md:flex-row gap-8 animate-pulse">
          <div className="w-full md:w-72 aspect-[2/3] bg-gray-200 rounded-md" />
          <div className="flex-1 flex flex-col gap-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-5 bg-gray-200 rounded w-1/3" />
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-5/6" />
            <div className="h-3 bg-gray-200 rounded w-4/6" />
          </div>
        </div>
      </div>
    );
  }

  if (bookStatus === "error" || !viewedBook) {
    return (
      <div className="container mx-auto max-w-5xl px-4 lg:px-6 py-10">
        <GoBackButton onClick={() => navigate(-1)} />
        <div className="py-20 text-center text-neutral-500">
          Couldn't load that book.
        </div>
      </div>
    );
  }

  const unlocked =
    (subscription && subscription.length > 0) ||
    viewedBook.isPurchased ||
    viewedBook.price === 0;

  const descLong = (viewedBook.description || "").length > 280;

  return (
    <div className="container mx-auto max-w-5xl px-4 lg:px-6 py-6 md:py-10">
      <GoBackButton onClick={() => navigate(-1)} />

      <nav aria-label="Breadcrumb" className="mt-6 text-sm text-neutral-500 flex flex-wrap gap-1">
        <Link to="/user-dashboard" className="hover:text-black transition">
          Home
        </Link>
        <span>/</span>
        <Link
          to={`/user-dashboard/categories?genre=${viewedBook.genre || ""}`}
          className="hover:text-black transition"
        >
          {viewedBook.genre || "—"}
        </Link>
        <span>/</span>
        <span className="text-black truncate max-w-xs">{viewedBook.bookTitle}</span>
      </nav>

      <div className="mt-6 flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-72 shrink-0 mx-auto md:mx-0">
          <div className="aspect-[2/3] bg-gray-100 rounded-md overflow-hidden shadow-md">
            <img
              src={viewedBook.bookCover || FALLBACK_COVER}
              onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
              alt={viewedBook.bookTitle ? `${viewedBook.bookTitle} cover` : "Book cover"}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl md:text-3xl font-bold text-neutral-800">
            {viewedBook.bookTitle}
          </h1>
          <p className="text-lg text-neutral-700 mt-2">
            by <span className="font-medium">{viewedBook.author}</span>
          </p>

          <div className="text-sm text-neutral-700 leading-6 mt-5">
            {descLong && !descExpanded
              ? `${viewedBook.description.slice(0, 280).trim()}…`
              : viewedBook.description}
            {descLong && (
              <button
                type="button"
                onClick={() => setDescExpanded((v) => !v)}
                className="ml-2 text-green-600 hover:text-green-700 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
              >
                {descExpanded ? "Read less" : "Read more"}
              </button>
            )}
          </div>

          {viewedBook.genre && (
            <div className="text-sm text-neutral-500 uppercase tracking-wide mt-4">
              {viewedBook.genre}
            </div>
          )}

          <div className="text-2xl font-bold text-black mt-3">
            {formatPrice(viewedBook.price)}
          </div>

          {unlocked ? (
            <DownloadAndReadOnline
              book={viewedBook}
              handleStatus={handleStatus}
              setStatusTitle={setStatusTitle}
              setStatusMessage={setStatusMessage}
              setStatusColor={setStatusColor}
              subscription={subscription}
              isPurchased={viewedBook.isPurchased}
              dep={() => setDep((v) => !v)}
            />
          ) : (
            <div className="flex flex-wrap gap-3 mt-6">
              <button
                type="button"
                onClick={() => setBuyOpen(true)}
                className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-green-600 border-2 border-green-600 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleSaveBook}
                className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-rose-500 border-2 border-rose-200 rounded-md hover:border-rose-500 hover:bg-rose-50 transition focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
              >
                Add to Saved
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-neutral-800">
          Reviews and Ratings
        </h2>
        <div className="h-px bg-gray-200 mt-3" />

        <div className="flex flex-col md:flex-row md:items-start gap-8 mt-6">
          <div className="w-full md:w-60 shrink-0">
            <div className="text-sm text-neutral-800">Overall rating</div>
            {viewedBook.rating ? (
              <>
                <div className="text-base text-neutral-800 mt-3">
                  {viewedBook.rating} out of 5
                </div>
                <div className="mt-2">
                  <Rating rate={viewedBook.rating} />
                </div>
              </>
            ) : (
              <div className="text-sm text-neutral-500 mt-3">
                No ratings yet.
              </div>
            )}
          </div>

          <div className="flex-1 w-full">
            {!showRateForm ? (
              <button
                type="button"
                onClick={() => setShowRateForm(true)}
                className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Rate and Review
              </button>
            ) : (
              <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-semibold text-neutral-800">
                    Your rating:
                  </span>
                  <Rate value={myRating} onChange={setMyRating} />
                </div>
                <textarea
                  name="review"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Share your thoughts about this book…"
                  rows={4}
                  className="w-full text-sm text-black bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    {submittingReview ? "Submitting…" : "Submit review"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowRateForm(false);
                      setMyRating(0);
                      setReview("");
                    }}
                    className="px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-md transition focus:outline-none focus:ring-2 focus:ring-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12">
          <div className="text-sm font-medium text-neutral-800 mb-2">
            All Book Reviews
          </div>
          <div className="h-px bg-gray-200" />

          {ratesStatus === "loading" && (
            <div className="py-6 text-center text-neutral-500">Loading reviews…</div>
          )}
          {ratesStatus === "error" && (
            <div className="py-6 text-center text-neutral-500">
              Couldn't load reviews.
            </div>
          )}
          {ratesStatus === "ready" && rates.length === 0 && (
            <div className="py-6 text-center text-neutral-500">
              No reviews yet. Be the first.
            </div>
          )}
          {ratesStatus === "ready" && rates.length > 0 && (
            <div className="flex flex-col">
              {rates.map((r) => (
                <RateCard key={r.id} rate={r.rating} rating={r} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={buyOpen}
        onRequestClose={() => setBuyOpen(false)}
        ariaHideApp={false}
        style={centeredModalStyle}
      >
        <PaymentOptions
          book={viewedBook}
          handleStatus={handleStatus}
          setStatusTitle={setStatusTitle}
          setStatusMessage={setStatusMessage}
          setStatusColor={setStatusColor}
          handleBuy={() => setBuyOpen(false)}
          dep={() => setDep((v) => !v)}
        />
      </Modal>
    </div>
  );
};
