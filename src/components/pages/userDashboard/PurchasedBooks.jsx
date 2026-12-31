import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import axios from "../../../api/axios.jsx";
import { useData } from "../../../hooks/useData.js";
import { BookRow } from "./BookRow.jsx";
import { DownloadBookModal } from "./DownloadBookModal.jsx";
import { GoBackButton, Pagination } from "./Pagination.jsx";

export const PurchasedBooks = ({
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
  const [purchasedBooks, setPurchasedBooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [modalBook, setModalBook] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!userData?.accessToken) return;
    let cancelled = false;
    setStatus("loading");

    axios
      .get(`/book/purchased?sortDir=desc&pageNo=${page}`, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      })
      .then((res) => {
        if (cancelled) return;
        setPurchasedBooks(res.data?.responseData?.content ?? []);
        setIsLast(Boolean(res.data?.responseData?.last));
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [page, userData?.accessToken]);

  const fetchBookBlob = async (bookId) => {
    const res = await axios.get(`/book/download?book_id=${bookId}`, {
      responseType: "blob",
      headers: { Authorization: `Bearer ${userData.accessToken}` },
    });
    return new Blob([res.data], { type: "application/pdf" });
  };

  const handleDownload = async () => {
    if (!modalBook) return;
    setDownloading(true);
    try {
      const blob = await fetchBookBlob(modalBook.id);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${modalBook.bookTitle || "book"}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setModalBook(null);
      enableStatus(
        "Download Successful",
        "Your book has been downloaded.",
        "bg-green-600",
      );
    } catch {
      enableStatus(
        "Oops!",
        "Couldn't download that book. Please try again.",
        "bg-red-600",
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleReadOnline = async (book) => {
    try {
      const blob = await fetchBookBlob(book.id);
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      enableStatus(
        "Oops!",
        "Couldn't open that book. Please try again.",
        "bg-red-600",
      );
    }
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 lg:px-6 py-6 md:py-10">
      <GoBackButton onClick={() => navigate(-1)} />

      <h1 className="text-2xl md:text-3xl font-bold text-black mt-6 mb-6 tracking-wide">
        My Purchased Books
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
          Couldn't load your purchased books. Please try again.
        </div>
      )}

      {status === "ready" && purchasedBooks.length === 0 && (
        <div className="py-20 text-center text-neutral-500">
          You haven't purchased any books yet.
        </div>
      )}

      {status === "ready" && purchasedBooks.length > 0 && (
        <>
          <div className="flex flex-col">
            {purchasedBooks.map((book) => (
              <BookRow
                key={book.id}
                book={book}
                actions={
                  <>
                    <button
                      type="button"
                      onClick={() => setModalBook(book)}
                      className="px-6 py-2.5 text-sm font-medium uppercase text-green-600 border border-green-600 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                      Download
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReadOnline(book)}
                      className="px-6 py-2.5 text-sm font-medium uppercase text-green-600 border border-green-600 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                      Read Online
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

      <Modal
        isOpen={Boolean(modalBook)}
        onRequestClose={() => !downloading && setModalBook(null)}
        ariaHideApp={false}
        style={{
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
            maxWidth: "26rem",
            background: "white",
            borderRadius: "0.75rem",
            padding: "1.5rem",
            border: "none",
            overflow: "visible",
          },
        }}
      >
        <DownloadBookModal
          bookTitle={modalBook?.bookTitle}
          loading={downloading}
          onCancel={() => !downloading && setModalBook(null)}
          onContinue={handleDownload}
        />
      </Modal>
    </div>
  );
};
