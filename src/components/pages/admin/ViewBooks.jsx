import { useEffect, useState } from "react";
import Modal from "react-modal";
import { ClipLoader } from "react-spinners";
import axios from "../../../api/axios.jsx";
import { useConfig } from "../../../hooks/useConfig.js";
import { formatDate } from "../../../hooks/formatDate.js";
import { Rating } from "../../../utils/Rating.jsx";
import { EditBookModal } from "./EditBookModal.jsx";
import { GoBackButton, Pagination } from "../userDashboard/Pagination.jsx";

const FALLBACK_COVER =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='16'%3ENo cover%3C/text%3E%3C/svg%3E";

const formatPrice = (p) => (p === 0 ? "FREE" : `₦${Number(p || 0).toLocaleString()}`);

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
    maxWidth: "28rem",
    background: "transparent",
    border: "none",
    padding: 0,
    overflow: "visible",
  },
};

const wideModalStyle = {
  ...centeredModalStyle,
  content: { ...centeredModalStyle.content, maxWidth: "48rem" },
};

export const ViewBooks = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);
  const [status, setStatus] = useState("loading");
  const [books, setBooks] = useState([]);
  const [selected, setSelected] = useState(null);
  const [selectedHidden, setSelectedHidden] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [dep, setDep] = useState(false);

  const refresh = () => setDep((v) => !v);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    axios
      .get(`/book/books?pageNo=${page}&sortDir=desc`, useConfig())
      .then((res) => {
        if (cancelled) return;
        setBooks(res.data?.responseData?.content ?? []);
        setIsLast(Boolean(res.data?.responseData?.last));
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, [page, dep]);

  const openDetail = async (bookId) => {
    try {
      const res = await axios.get(`/book/get-book/${bookId}`, useConfig());
      const book = res.data.responseData;
      setSelected(book);
      setSelectedHidden(Boolean(book?.hidden));
    } catch {
      enableStatus("Oops!", "Couldn't load that book.", "bg-red-600");
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    setDeleting(true);
    try {
      await axios.delete(`/book/delete/${selected.id}`, useConfig());
      enableStatus("Deleted", "Book deleted successfully.", "bg-green-600");
      setDeleteOpen(false);
      setSelected(null);
      refresh();
    } catch {
      enableStatus("Oops!", "Something went wrong. Please try again.", "bg-red-600");
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleHide = async () => {
    if (!selected) return;
    try {
      const res = await axios.patch(`/book/hide/${selected.id}`, null, useConfig());
      const hidden = Boolean(res.data?.responseData);
      setSelectedHidden(hidden);
      enableStatus(
        "Success",
        `Book ${hidden ? "hidden" : "unhidden"} successfully.`,
        "bg-green-600",
      );
      refresh();
    } catch {
      enableStatus("Oops!", "Something went wrong. Please try again.", "bg-red-600");
    }
  };

  if (selected) {
    return (
      <div className="container mx-auto max-w-4xl px-4 lg:px-6 py-8">
        <GoBackButton onClick={() => setSelected(null)} />

        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-5 md:p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-40 shrink-0 mx-auto md:mx-0">
              <div className="aspect-[2/3] bg-gray-100 rounded-md overflow-hidden shadow-md">
                <img
                  src={selected.bookCover || FALLBACK_COVER}
                  onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
                  alt={selected.bookTitle ? `${selected.bookTitle} cover` : "Cover"}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl font-bold text-zinc-900">
                {selected.bookTitle}
              </h1>
              <p className="text-sm text-neutral-500 mt-1">by {selected.author}</p>
              <p className="text-sm text-neutral-700 mt-3 whitespace-pre-line">
                {selected.description}
              </p>
              {selected.rating ? (
                <div className="mt-3">
                  <Rating rate={selected.rating} />
                </div>
              ) : (
                <div className="text-sm text-neutral-500 mt-3">No rating yet</div>
              )}
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 text-sm">
            <div>
              <dt className="text-neutral-500">Genre</dt>
              <dd className="text-neutral-800 uppercase tracking-wide">{selected.genre || "—"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Price</dt>
              <dd className={selected.price === 0 ? "text-green-600 font-bold" : "text-neutral-800 font-semibold"}>
                {formatPrice(selected.price)}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-500">Added</dt>
              <dd className="text-neutral-800">{formatDate(selected.dateCreated)}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white bg-red-500 hover:bg-red-600 rounded-md transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={handleToggleHide}
              className={`px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white rounded-md transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                selectedHidden
                  ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
                  : "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-500"
              }`}
            >
              {selectedHidden ? "Unhide" : "Hide"}
            </button>
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Edit
            </button>
          </div>
        </div>

        <Modal
          isOpen={deleteOpen}
          onRequestClose={() => setDeleteOpen(false)}
          ariaHideApp={false}
          style={centeredModalStyle}
        >
          <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md relative">
            <button
              type="button"
              onClick={() => setDeleteOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <h2 className="text-lg font-semibold text-neutral-900">Delete this book?</h2>
            <p className="text-sm text-neutral-500 mt-2">
              Are you sure? This action cannot be undone.
            </p>
            <div className="flex gap-3 mt-5">
              <button
                type="button"
                onClick={() => setDeleteOpen(false)}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-neutral-700 border border-gray-300 hover:bg-gray-50 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                No, keep it
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 rounded-md transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                {deleting ? <ClipLoader color="#ffffff" size={18} /> : "Delete"}
              </button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={editOpen}
          onRequestClose={() => setEditOpen(false)}
          ariaHideApp={false}
          style={wideModalStyle}
        >
          <EditBookModal
            handleStatus={handleStatus}
            setStatusTitle={setStatusTitle}
            setStatusMessage={setStatusMessage}
            setStatusColor={setStatusColor}
            id={selected.id}
            selectedBook={selected}
            closeModal={() => {
              setEditOpen(false);
              refresh();
            }}
          />
        </Modal>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 lg:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-zinc-700" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
        <h1 className="text-2xl md:text-3xl font-bold text-zinc-900">All Uploaded Books</h1>
      </div>

      {status === "loading" && (
        <div className="space-y-4 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4 bg-white rounded-lg p-4 shadow">
              <div className="w-16 h-24 bg-gray-200 rounded" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="py-16 text-center text-neutral-500">
          Couldn't load books. Please try again.
        </div>
      )}

      {status === "ready" && books.length === 0 && (
        <div className="py-16 text-center text-neutral-500 border border-dashed border-gray-300 rounded-lg">
          No books uploaded yet.
        </div>
      )}

      {status === "ready" && books.length > 0 && (
        <>
          <ul className="flex flex-col gap-3">
            {books.map((book) => (
              <li
                key={book.id}
                className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="w-20 aspect-[2/3] shrink-0 bg-gray-100 rounded overflow-hidden">
                  <img
                    src={book.bookCover || FALLBACK_COVER}
                    onError={(e) => (e.currentTarget.src = FALLBACK_COVER)}
                    alt={book.bookTitle ? `${book.bookTitle} cover` : "Cover"}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base font-semibold text-slate-900 truncate">
                    {book.bookTitle}
                  </div>
                  <div className="text-sm text-slate-600 mt-0.5 truncate">
                    by {book.author}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wide flex items-center gap-2">
                    <span>{book.genre || "—"}</span>
                    {book.hidden && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-[10px] font-semibold uppercase">
                        Hidden
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openDetail(book.id)}
                  className="self-start sm:self-center px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  View
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Pagination
              page={page}
              isLast={isLast}
              onPrev={() => setPage((p) => Math.max(0, p - 1))}
              onNext={() => setPage((p) => p + 1)}
            />
          </div>
        </>
      )}
    </div>
  );
};
