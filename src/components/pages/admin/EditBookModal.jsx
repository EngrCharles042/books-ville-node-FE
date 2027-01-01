import { useState } from "react";
import { ClipLoader } from "react-spinners";
import axios from "../../../api/axios.jsx";
import { useConfig } from "../../../hooks/useConfig.js";

const GENRES = [
  { value: "ADVENTURE", label: "Adventure" },
  { value: "FANTASY", label: "Fantasy" },
  { value: "HORROR", label: "Horror" },
  { value: "MUSICAL", label: "Musical" },
  { value: "NON_FICTION", label: "Non Fiction" },
  { value: "ROMANCE", label: "Romance" },
  { value: "SPIRITUAL", label: "Spiritual" },
];

const labelClass = "text-neutral-800 text-sm font-medium mb-1";
const inputClass =
  "w-full text-sm text-black bg-white border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition";

export const EditBookModal = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  id,
  selectedBook,
  closeModal,
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    author: selectedBook?.author || "",
    bookTitle: selectedBook?.bookTitle || "",
    genre: selectedBook?.genre || "",
    description: selectedBook?.description || "",
    price: selectedBook?.price ?? "",
  });

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isValid =
    formData.bookTitle.trim() &&
    formData.author.trim() &&
    formData.genre &&
    formData.description.trim() &&
    formData.price !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    try {
      await axios.put(
        `/book/edit/${id}`,
        { ...formData, price: Number(formData.price) },
        useConfig(),
      );
      enableStatus("Book updated", "Your book has been updated.", "bg-green-600");
      setTimeout(closeModal, 1200);
    } catch {
      enableStatus("Oops!", "Something went wrong. Update failed.", "bg-red-600");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl w-full max-w-2xl mx-auto max-h-[90vh] overflow-y-auto relative">
      <button
        type="button"
        onClick={closeModal}
        aria-label="Close"
        className="sticky top-3 float-right mr-3 w-8 h-8 flex items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-green-500 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-zinc-900">Edit Book</h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label htmlFor="edit-bookTitle" className={labelClass}>
              Book Title
            </label>
            <input
              id="edit-bookTitle"
              type="text"
              name="bookTitle"
              value={formData.bookTitle}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="edit-author" className={labelClass}>
              Author
            </label>
            <input
              id="edit-author"
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col">
              <label htmlFor="edit-price" className={labelClass}>
                Price (₦)
              </label>
              <input
                id="edit-price"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="1"
                className={inputClass}
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="edit-genre" className={labelClass}>
                Genre
              </label>
              <select
                id="edit-genre"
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
            <label htmlFor="edit-description" className={labelClass}>
              Description
            </label>
            <textarea
              id="edit-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              className={inputClass}
              required
            />
          </div>

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-neutral-700 border border-gray-300 hover:bg-gray-50 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid || loading}
              className="flex-1 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              {loading ? <ClipLoader color="#ffffff" size={18} /> : "Update Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
