import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookCard } from "./BookCard.jsx";
import axios from "../../../api/axios.jsx";

const Section = ({ title, viewAllTo, viewAllLabel = "View all", status, books }) => (
  <div className="mt-12 md:mt-16 first:mt-0">
    <div className="flex items-center justify-between gap-4 mb-6 md:mb-8">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide text-black">
        {title}
      </h2>
      <Link
        to={viewAllTo}
        className="shrink-0 text-sm md:text-base font-semibold text-green-600 hover:text-green-700 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-1 py-1"
      >
        {viewAllLabel}
      </Link>
    </div>

    {status === "loading" && (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-[2/3] bg-gray-200 rounded-xl" />
            <div className="h-4 bg-gray-200 rounded mt-3 w-3/4" />
            <div className="h-3 bg-gray-200 rounded mt-2 w-1/2" />
          </div>
        ))}
      </div>
    )}

    {status === "error" && (
      <div className="py-10 text-center text-neutral-500">
        Couldn't load books. Please try again later.
      </div>
    )}

    {status === "ready" && books.length === 0 && (
      <div className="py-10 text-center text-neutral-500">
        No books to show yet.
      </div>
    )}

    {status === "ready" && books.length > 0 && (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            bookId={book.id}
            image={book.bookCover}
            name={book.bookTitle}
            author={book.author}
            price={book.price}
          />
        ))}
      </div>
    )}
  </div>
);

export const BestSellingAndPopularBooks = () => {
  const [recent, setRecent] = useState({ status: "loading", data: [] });
  const [fantasy, setFantasy] = useState({ status: "loading", data: [] });
  const [bestSelling, setBestSelling] = useState({ status: "loading", data: [] });

  useEffect(() => {
    let cancelled = false;

    axios
      .get("/book/books?sortDir=desc&pageSize=1000")
      .then((res) => {
        if (cancelled) return;
        const all = res.data?.responseData?.content ?? [];
        setRecent({ status: "ready", data: all.slice(0, 4) });
        setFantasy({
          status: "ready",
          data: all.filter((b) => b.genre === "FANTASY").slice(0, 4),
        });
      })
      .catch(() => {
        if (cancelled) return;
        setRecent({ status: "error", data: [] });
        setFantasy({ status: "error", data: [] });
      });

    axios
      .get("/transaction/best-seller")
      .then((res) => {
        if (cancelled) return;
        setBestSelling({
          status: "ready",
          data: (res.data?.responseData ?? []).slice(0, 4),
        });
      })
      .catch(() => {
        if (cancelled) return;
        setBestSelling({ status: "error", data: [] });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="container mx-auto px-4 lg:px-6 py-10 md:py-14 max-w-7xl">
      <Section
        title="Best Selling & Popular"
        viewAllTo="/user-dashboard/categories"
        status={bestSelling.status}
        books={bestSelling.data}
      />
      <Section
        title="Fantasy Books"
        viewAllTo="/user-dashboard/categories?genre=FANTASY"
        viewAllLabel="View all"
        status={fantasy.status}
        books={fantasy.data}
      />
      <Section
        title="Recently Added"
        viewAllTo="/user-dashboard/categories"
        viewAllLabel="See more"
        status={recent.status}
        books={recent.data}
      />
    </section>
  );
};
