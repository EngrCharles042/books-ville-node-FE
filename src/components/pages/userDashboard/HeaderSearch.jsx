import { useEffect, useRef, useState } from "react";
import axios from "../../../api/axios.jsx";
import { BookDisplayCard } from "../userCategory/comps/BookDisplayCard.jsx";

export const HeaderSearch = ({
  search,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [isLast, setIsLast] = useState(false);
  const [page, setPage] = useState(0);
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("idle");
  const latestReqRef = useRef(0);

  useEffect(() => {
    setPage(0);
  }, [search]);

  useEffect(() => {
    if (!search || search.trim().length === 0) {
      setBooks([]);
      setStatus("idle");
      return;
    }
    const term = search.trim();
    setStatus("loading");
    const token = ++latestReqRef.current;
    const handle = setTimeout(async () => {
      try {
        const res = await axios.get(
          `/book/admin-search?search=${encodeURIComponent(term)}&pageNo=${page}&pageSize=10`,
        );
        if (token !== latestReqRef.current) return;
        const data = res.data?.responseData ?? {};
        setBooks(data.content ?? []);
        setIsLast(Boolean(data.last));
        setStatus("ready");
      } catch {
        if (token !== latestReqRef.current) return;
        setStatus("error");
      }
    }, 300);
    return () => clearTimeout(handle);
  }, [search, page]);

  if (status === "idle") return null;

  return (
    <div className="flex flex-col w-full">
      {status === "loading" && (
        <div className="py-12 text-center text-neutral-500">Searching…</div>
      )}

      {status === "error" && (
        <div className="py-12 text-center text-neutral-500">
          Couldn't run that search. Please try again.
        </div>
      )}

      {status === "ready" && books.length === 0 && (
        <div className="py-12 text-center text-neutral-500">
          No results for "{search}".
        </div>
      )}

      {status === "ready" && books.length > 0 && (
        <>
          <div className="flex flex-col gap-4">
            {books.map((book) => (
              <BookDisplayCard
                key={book.id}
                book={book}
                handleStatus={handleStatus}
                setStatusTitle={setStatusTitle}
                setStatusMessage={setStatusMessage}
                setStatusColor={setStatusColor}
              />
            ))}
          </div>

          {(page > 0 || !isLast) && (
            <div className="flex gap-3 justify-end mt-6 mb-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                disabled={isLast}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
