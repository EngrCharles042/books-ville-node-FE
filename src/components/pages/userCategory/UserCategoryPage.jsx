import { useEffect, useMemo, useRef, useState } from "react";
import axios from "../../../api/axios.jsx";
import { BookDisplayCard } from "./comps/BookDisplayCard.jsx";
import { Filters } from "./Filters.jsx";

const BUDGET_RANGES = {
  "1": (p) => p < 10000,
  "2": (p) => p >= 10000 && p < 20000,
  "3": (p) => p >= 20000 && p < 25000,
  "4": (p) => p >= 25000,
};

const emptyFilters = () => ({
  FANTASY: "",
  ROMANCE: "",
  NON_FICTION: "",
  ADVENTURE: "",
  HORROR: "",
  MUSICAL: "",
  SPIRITUAL: "",
  rating: "",
  budget: "",
});

export const UserCategoryPage = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);
  const [filterData, setFilterData] = useState(emptyFilters);
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const latestReqRef = useRef(0);

  const activeGenres = useMemo(
    () =>
      ["FANTASY", "ROMANCE", "NON_FICTION", "ADVENTURE", "HORROR", "MUSICAL", "SPIRITUAL"]
        .filter((g) => filterData[g]),
    [filterData],
  );
  const hasBudget = Boolean(filterData.budget);
  const hasRating = Boolean(filterData.rating);
  const hasGenre = activeGenres.length > 0;

  useEffect(() => {
    setPage(0);
  }, [filterData]);

  useEffect(() => {
    setStatus("loading");
    const token = ++latestReqRef.current;

    const run = async () => {
      try {
        let items = [];
        let last = true;

        if (!hasGenre && !hasBudget && !hasRating) {
          const res = await axios.get(`/book/books?pageNo=${page}&pageSize=10`);
          items = res.data?.responseData?.content ?? [];
          last = Boolean(res.data?.responseData?.last);
        } else if (hasGenre) {
          const params = activeGenres
            .map((g, i) => `${i === 0 ? "genre" : `genre${i + 1}`}=${encodeURIComponent(g)}`)
            .join("&");
          const res = await axios.get(`/book/filter?${params}`);
          items = res.data?.responseData ?? [];
        } else if (hasRating && !hasBudget) {
          const res = await axios.get(
            `/filter/books/rating?rating=${encodeURIComponent(filterData.rating)}`,
          );
          items = res.data?.responseData?.content ?? res.data?.responseData ?? [];
        } else {
          const res = await axios.get("/book");
          items = res.data?.responseData ?? [];
        }

        if (hasBudget) {
          const matches = BUDGET_RANGES[filterData.budget] || (() => true);
          items = items.filter((b) => matches(Number(b.price)));
        }
        if (hasRating && (hasGenre || hasBudget)) {
          const r = Number(filterData.rating);
          items = items.filter((b) => Number(b.rating) >= r);
        }

        if (token !== latestReqRef.current) return;
        setBooks(items);
        setIsLast(last);
        setStatus("ready");
      } catch {
        if (token !== latestReqRef.current) return;
        setStatus("error");
      }
    };

    run();
  }, [page, filterData, hasBudget, hasGenre, hasRating, activeGenres]);

  const refresh = () => latestReqRef.current && setStatus((s) => s);

  return (
    <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-6 md:py-10">
      <div className="flex items-end justify-between gap-4 mb-6 md:mb-10 flex-wrap">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight">
          Explore all Deals
        </h1>
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="lg:hidden flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-black hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-6 lg:gap-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Filters setFilterData={setFilterData} setDep={refresh} />
          </div>
        </aside>

        <section>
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
              Couldn't load books. Please try again later.
            </div>
          )}

          {status === "ready" && books.length === 0 && (
            <div className="py-20 text-center text-neutral-500">
              No books match your filters.
            </div>
          )}

          {status === "ready" && books.length > 0 && (
            <>
              <div className="flex flex-col">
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

              {!hasGenre && !hasRating && !hasBudget && (page > 0 || !isLast) && (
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
        </section>
      </div>

      {filtersOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[90] bg-black/50"
          onClick={() => setFiltersOpen(false)}
          aria-hidden="true"
        >
          <div
            className="absolute right-0 top-0 h-full w-full max-w-xs bg-white shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100 sticky top-0 bg-white">
              <div className="text-lg font-semibold">Filters</div>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-label="Close filters"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <Filters setFilterData={setFilterData} setDep={refresh} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
