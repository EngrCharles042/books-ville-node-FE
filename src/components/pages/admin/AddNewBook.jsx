import { useState } from "react";
import Modal from "react-modal";
import { UploadBookModal } from "./UploadBookModal.jsx";

const GENRES = [
  { value: "ADVENTURE", label: "Adventure" },
  { value: "FANTASY", label: "Fantasy" },
  { value: "HORROR", label: "Horror" },
  { value: "MUSICAL", label: "Musical" },
  { value: "NON_FICTION", label: "Non Fiction" },
  { value: "ROMANCE", label: "Romance" },
  { value: "SPIRITUAL", label: "Spiritual" },
];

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
    maxWidth: "32rem",
    background: "transparent",
    border: "none",
    padding: 0,
    overflow: "visible",
  },
};

const labelClass = "text-neutral-800 text-sm font-medium mb-1";
const inputClass =
  "w-full text-sm text-black bg-white border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition";

export const AddNewBook = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [formData, setFormData] = useState({
    author: "",
    bookTitle: "",
    genre: "",
    description: "",
    price: "",
  });
  const [modalOpen, setModalOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isValid =
    formData.bookTitle.trim() &&
    formData.author.trim() &&
    formData.genre &&
    formData.description.trim() &&
    formData.price !== "";

  const handleOpenUpload = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setModalOpen(true);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 lg:px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-green-50 text-green-700 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-900">Add New Book</h1>
        </div>

        <button
          type="submit"
          form="add-book-form"
          disabled={!isValid}
          className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Add Book
        </button>
      </div>

      <form
        id="add-book-form"
        onSubmit={handleOpenUpload}
        className="flex flex-col gap-5 bg-white border border-gray-200 rounded-lg p-5 md:p-6"
      >
        <div className="flex flex-col">
          <label htmlFor="bookTitle" className={labelClass}>
            Book Title
          </label>
          <input
            id="bookTitle"
            type="text"
            name="bookTitle"
            value={formData.bookTitle}
            onChange={handleChange}
            placeholder="To Kill a Mocking Bird"
            className={inputClass}
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="author" className={labelClass}>
            Author
          </label>
          <input
            id="author"
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Harper Lee"
            className={inputClass}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col">
            <label htmlFor="price" className={labelClass}>
              Price (₦)
            </label>
            <input
              id="price"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="1000"
              min="0"
              step="1"
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="genre" className={labelClass}>
              Genre
            </label>
            <select
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="" disabled>
                Select a genre
              </option>
              {GENRES.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="A short synopsis…"
            rows={6}
            className={inputClass}
            required
          />
        </div>
      </form>

      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        ariaHideApp={false}
        style={centeredModalStyle}
      >
        <UploadBookModal
          formData={formData}
          onCancel={() => setModalOpen(false)}
          handleStatus={handleStatus}
          setStatusTitle={setStatusTitle}
          setStatusMessage={setStatusMessage}
          setStatusColor={setStatusColor}
        />
      </Modal>
    </div>
  );
};
