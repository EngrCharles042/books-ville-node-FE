import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { ClipLoader } from "react-spinners";
import axios from "../../../api/axios.jsx";

const MAX_COVER_MB = 10;
const MAX_FILE_MB = 50;

const DropArea = ({ label, file, onFile, accept, maxMB, error }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept,
    maxSize: maxMB * 1024 * 1024,
    multiple: false,
    onDropAccepted: (files) => onFile(files[0]),
    onDropRejected: () => onFile(null, `File must be under ${maxMB}MB and of the right type.`),
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-md px-4 py-6 text-center cursor-pointer transition focus:outline-none focus:ring-2 focus:ring-green-500 ${
          isDragActive
            ? "border-green-500 bg-green-50"
            : file
            ? "border-green-500"
            : "border-gray-300 hover:border-green-400"
        }`}
      >
        <input {...getInputProps()} />
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 mx-auto text-gray-400" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <div className="mt-2 text-sm font-semibold text-neutral-800">{label}</div>
        {file ? (
          <div className="text-xs text-green-700 mt-2 truncate">
            {file.name} · {(file.size / 1024 / 1024).toFixed(2)} MB
          </div>
        ) : (
          <div className="text-xs text-neutral-500 mt-1">
            Drag and drop, or click to browse (max {maxMB}MB)
          </div>
        )}
      </div>
      {error && <div className="text-xs text-red-600 mt-1">{error}</div>}
    </div>
  );
};

export const UploadBookModal = ({
  onCancel,
  formData,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [bookCover, setBookCover] = useState(null);
  const [bookFile, setBookFile] = useState(null);
  const [coverError, setCoverError] = useState("");
  const [fileError, setFileError] = useState("");
  const [loading, setLoading] = useState(false);

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bookCover || !bookFile) {
      if (!bookCover) setCoverError("Cover is required.");
      if (!bookFile) setFileError("Book file is required.");
      return;
    }

    const userData = JSON.parse(localStorage.getItem("userData") || "null");
    const body = new FormData();
    body.append("author", formData.author);
    body.append("bookTitle", formData.bookTitle);
    body.append("genre", formData.genre);
    body.append("description", formData.description);
    body.append("price", formData.price);
    body.append("bookCover", bookCover);
    body.append("bookFile", bookFile);

    setLoading(true);
    try {
      await axios.post("/book/add-book", body, {
        headers: { Authorization: `Bearer ${userData?.accessToken}` },
      });
      enableStatus("Book added", "Your book has been added successfully.", "bg-green-600");
      setTimeout(onCancel, 1500);
    } catch {
      enableStatus("Oops!", "Something went wrong. Book upload failed.", "bg-red-600");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg mx-auto rounded-xl p-6 w-full max-w-md relative">
      <button
        type="button"
        onClick={onCancel}
        aria-label="Close"
        className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      <h2 className="text-lg font-bold text-neutral-800 mb-4">Upload files</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <DropArea
          label="Book cover"
          file={bookCover}
          onFile={(f, err) => {
            setBookCover(f);
            setCoverError(err || "");
          }}
          accept={{ "image/*": [".jpg", ".jpeg", ".png", ".webp"] }}
          maxMB={MAX_COVER_MB}
          error={coverError}
        />

        <DropArea
          label="Book file (PDF)"
          file={bookFile}
          onFile={(f, err) => {
            setBookFile(f);
            setFileError(err || "");
          }}
          accept={{ "application/pdf": [".pdf"] }}
          maxMB={MAX_FILE_MB}
          error={fileError}
        />

        <div className="flex gap-3 mt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-red-600 border border-red-500 hover:bg-red-50 rounded-md transition focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {loading ? <ClipLoader color="#ffffff" size={18} /> : "Upload Book"}
          </button>
        </div>
      </form>
    </div>
  );
};
