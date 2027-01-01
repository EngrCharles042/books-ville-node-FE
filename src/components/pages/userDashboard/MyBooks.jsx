import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../../../api/axios.jsx";
import { BookCard } from "../landing/BookCard.jsx";
import { MyBookCard } from "./MyBookCard.jsx";
import { useData } from "../../../hooks/useData.js";

const Section = ({ title, viewAllTo, status, books, emptyLabel, children, renderItem }) => (
  <section className="mt-10 md:mt-14 first:mt-0">
    <div className="flex items-center justify-between gap-4 mb-5">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-black tracking-wide">
        {title}
      </h2>
      {viewAllTo && (
        <Link
          to={viewAllTo}
          className="shrink-0 text-sm md:text-base font-semibold text-green-600 hover:text-green-700 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-1 py-1"
        >
          View all
        </Link>
      )}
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
      <div className="py-8 text-center text-neutral-500">
        Couldn't load this list. Try again later.
      </div>
    )}

    {status === "ready" && books.length === 0 && (
      <div className="py-8 text-center text-neutral-500">
        {emptyLabel}
      </div>
    )}

    {status === "ready" && books.length > 0 && (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {books.map(renderItem)}
      </div>
    )}

    {children}
  </section>
);

export const MyBooks = ({
  recommended,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const { userData } = useData();
  const [savedBooks, setSavedBooks] = useState({ status: "loading", data: [] });
  const [purchasedBooks, setPurchasedBooks] = useState({ status: "loading", data: [] });

  useEffect(() => {
    if (!userData?.accessToken) return;
    let cancelled = false;
    const auth = { headers: { Authorization: `Bearer ${userData.accessToken}` } };

    axios
      .get("/book/saved-books?sortDir=desc", auth)
      .then((res) => {
        if (cancelled) return;
        setSavedBooks({
          status: "ready",
          data: res.data?.responseData?.content ?? [],
        });
      })
      .catch(() => {
        if (!cancelled) setSavedBooks({ status: "error", data: [] });
      });

    axios
      .get("/book/purchased?sortDir=desc", auth)
      .then((res) => {
        if (cancelled) return;
        setPurchasedBooks({
          status: "ready",
          data: res.data?.responseData?.content ?? [],
        });
      })
      .catch(() => {
        if (!cancelled) setPurchasedBooks({ status: "error", data: [] });
      });

    return () => {
      cancelled = true;
    };
  }, [userData?.accessToken]);

  const recommendedState = {
    status: "ready",
    data: recommended ?? [],
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-8 md:py-10">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight mb-2">
        Welcome {userData?.firstName || "back"},
      </h1>
      <p className="text-neutral-500 mb-8">
        Here's what's new in your library.
      </p>

      <Section
        title="Your Purchased Books"
        viewAllTo="/user-dashboard/purchased-books"
        status={purchasedBooks.status}
        books={purchasedBooks.data.slice(0, 4)}
        emptyLabel="You haven't purchased any books yet."
        renderItem={(book) => (
          <MyBookCard
            key={book.id}
            bookId={book.id}
            image={book.bookCover}
            name={book.bookTitle}
            author={book.author}
          />
        )}
      />

      <Section
        title="Your Saved Books"
        viewAllTo="/user-dashboard/saved-books"
        status={savedBooks.status}
        books={savedBooks.data.slice(0, 4)}
        emptyLabel="You haven't saved any books yet."
        renderItem={(book) => (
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
        )}
      />

      <Section
        title="Recommended For You"
        viewAllTo="/user-dashboard/categories"
        status={recommendedState.status}
        books={recommendedState.data}
        emptyLabel="No recommendations yet — check back soon."
        renderItem={(book) => (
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
        )}
      />
    </div>
  );
};
