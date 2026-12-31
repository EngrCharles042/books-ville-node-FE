import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../../api/axios.jsx";
import { useData } from "../../../hooks/useData.js";
import { BookRow } from "./BookRow.jsx";
import { GoBackButton, Pagination } from "./Pagination.jsx";

export const SavedBooks = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();
  const { userData } = useData();

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);
  const [savedBooks, setSavedBooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!userData?.accessToken) return;
    let cancelled = false;
    setStatus("loading");

    axios
      .get(`/book/saved-books?sortDir=desc&pageNo=${page}`, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      })
      .then((res) => {
        if (cancelled) return;
        setSavedBooks(res.data?.responseData?.content ?? []);
        setIsLast(Boolean(res.data?.responseData?.last));
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [page, refreshKey, userData?.accessToken]);

  const handleRemove = async (id) => {
    try {
      await axios.delete(`/book/save/remove/${id}`, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      });
      enableStatus(
        "Removed",
        "Book removed from your saved list.",
        "bg-green-600",
      );
      setSavedBooks((books) => books.filter((b) => b.id !== id));
      setRefreshKey((k) => k + 1);
    } catch {
      enableStatus(
        "Oops!",
        "Couldn't remove that book. Please try again.",
        "bg-red-600",
      );
    }
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 lg:px-6 py-6 md:py-10">
      <GoBackButton onClick={() => navigate(-1)} />

      <h1 className="text-2xl md:text-3xl font-bold text-black mt-6 mb-6 tracking-wide">
        My Saved Books
      </h1>

      {status === "loading" && (
        <div className="flex flex-col gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-4 py-5 border-b border-zinc-100 animate-pulse">
              <div className="w-32 h-48 bg-gray-200 rounded-md" />
              <div className="flex-1 flex flex-col gap-3">
                <div className="h-5 bg-gray-200 rounded w-2/3" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-5/6" />
              </div>
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="py-20 text-center text-neutral-500">
          Couldn't load your saved books. Please try again.
        </div>
      )}

      {status === "ready" && savedBooks.length === 0 && (
        <div className="py-20 text-center text-neutral-500">
          You haven't saved any books yet.
        </div>
      )}

      {status === "ready" && savedBooks.length > 0 && (
        <>
          <div className="flex flex-col">
            {savedBooks.map((book) => (
              <BookRow
                key={book.id}
                book={book}
                actions={
                  <>
                    <button
                      type="button"
                      onClick={() => navigate(`/user-dashboard/book-details/${book.id}`)}
                      className="px-6 py-2.5 text-sm font-medium uppercase text-green-600 border border-green-600 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                      View Book
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(book.id)}
                      className="px-6 py-2.5 text-sm font-semibold text-red-500 border border-red-500 rounded-md hover:bg-red-500 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                      Remove From Wishlist
                    </button>
                  </>
                }
              />
            ))}
          </div>
          <Pagination
            page={page}
            isLast={isLast}
            onPrev={() => setPage((p) => Math.max(0, p - 1))}
            onNext={() => setPage((p) => p + 1)}
          />
        </>
      )}
    </div>
  );
};
