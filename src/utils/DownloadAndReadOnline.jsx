import { useState } from "react";
import Modal from "react-modal";
import axios from "../api/axios.jsx";
import { useData } from "../hooks/useData.js";
import { DownloadBookModal } from "../components/pages/userDashboard/DownloadBookModal.jsx";
import { PaymentOptions } from "../components/payment/PaymentOptions.jsx";
import { UpgradeOrBuy } from "./UpgradeOrBuy.jsx";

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
    maxWidth: "26rem",
    background: "transparent",
    border: "none",
    padding: 0,
    overflow: "visible",
  },
};

const centeredModalStyleWide = {
  ...centeredModalStyle,
  content: { ...centeredModalStyle.content, maxWidth: "36rem" },
};

export const DownloadAndReadOnline = ({
  book,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  subscription,
  isPurchased,
  dep,
}) => {
  const { userData } = useData();
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const canAccess =
    subscription === "VORACIOUS" || isPurchased || book?.price === 0;

  const fetchBlob = async () => {
    const res = await axios.get(`/book/download?book_id=${book.id}`, {
      responseType: "blob",
      headers: { Authorization: `Bearer ${userData?.accessToken}` },
    });
    return new Blob([res.data], { type: "application/pdf" });
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const blob = await fetchBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${book.bookTitle || "book"}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDownloadOpen(false);
      enableStatus(
        "Download Successful",
        "Your book has been downloaded.",
        "bg-green-600",
      );
    } catch (err) {
      const message =
        err?.response?.status === 404
          ? "This book's file is missing — please contact an admin."
          : "Couldn't download that book. Please try again.";
      enableStatus("Oops!", message, "bg-red-600");
    } finally {
      setDownloading(false);
    }
  };

  const handleReadOnline = async () => {
    if (!canAccess) {
      setUpgradeOpen(true);
      return;
    }
    const win = window.open("about:blank", "_blank");
    try {
      const blob = await fetchBlob();
      const url = URL.createObjectURL(blob);
      if (win) {
        win.location.href = url;
      } else {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (err) {
      if (win) win.close();
      const message =
        err?.response?.status === 404
          ? "This book's file is missing — please contact an admin."
          : "Couldn't open that book. Please try again.";
      enableStatus("Oops!", message, "bg-red-600");
    }
  };

  const handleSave = async () => {
    try {
      const res = await axios.get(`/book/save/${book.id}`, {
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

  return (
    <div className="flex flex-wrap gap-3 mt-6">
      {canAccess ? (
        <button
          type="button"
          onClick={() => setDownloadOpen(true)}
          className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-green-600 border-2 border-green-600 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Download
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setUpgradeOpen(true)}
          className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-500 hover:bg-green-600 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Upgrade or purchase to download
        </button>
      )}

      <button
        type="button"
        onClick={handleReadOnline}
        className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-green-600 border-2 border-green-600 rounded-md hover:bg-green-600 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        Read Online
      </button>

      <button
        type="button"
        onClick={handleSave}
        className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-rose-500 border-2 border-rose-200 rounded-md hover:border-rose-500 hover:bg-rose-50 transition focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
      >
        Add to Saved
      </button>

      <Modal
        isOpen={downloadOpen}
        onRequestClose={() => !downloading && setDownloadOpen(false)}
        ariaHideApp={false}
        style={{
          ...centeredModalStyle,
          content: {
            ...centeredModalStyle.content,
            background: "white",
            borderRadius: "0.75rem",
            padding: "1.5rem",
          },
        }}
      >
        <DownloadBookModal
          bookTitle={book?.bookTitle}
          loading={downloading}
          onCancel={() => !downloading && setDownloadOpen(false)}
          onContinue={handleDownload}
        />
      </Modal>

      <Modal
        isOpen={upgradeOpen}
        onRequestClose={() => setUpgradeOpen(false)}
        ariaHideApp={false}
        style={centeredModalStyleWide}
      >
        <UpgradeOrBuy
          handleCloseModal={() => setUpgradeOpen(false)}
          handlePurchaseBook={() => {
            setUpgradeOpen(false);
            setBuyOpen(true);
          }}
        />
      </Modal>

      <Modal
        isOpen={buyOpen}
        onRequestClose={() => setBuyOpen(false)}
        ariaHideApp={false}
        style={centeredModalStyleWide}
      >
        <PaymentOptions
          book={book}
          handleStatus={handleStatus}
          setStatusTitle={setStatusTitle}
          setStatusMessage={setStatusMessage}
          setStatusColor={setStatusColor}
          handleBuy={() => setBuyOpen(false)}
          dep={dep}
        />
      </Modal>
    </div>
  );
};
