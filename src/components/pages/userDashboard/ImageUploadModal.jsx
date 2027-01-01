import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { ClipLoader } from "react-spinners";
import axios from "../../../api/axios.jsx";
import { useData } from "../../../hooks/useData.js";

const ACCEPTED = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/gif": [".gif"],
};
const MAX_BYTES = 50 * 1024 * 1024;

export const ImageUploadModal = ({
  onCancel,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  setDep,
}) => {
  const { userData } = useData();
  const [clip, setClip] = useState(false);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPTED,
    multiple: false,
    maxSize: MAX_BYTES,
    onDropAccepted: (accepted) => {
      setErrorMsg("");
      setFile(accepted[0]);
    },
    onDropRejected: (rejections) => {
      const first = rejections[0]?.errors?.[0];
      if (first?.code === "file-too-large") {
        setErrorMsg("That file is larger than 50 MB.");
      } else if (first?.code === "file-invalid-type") {
        setErrorMsg("Only PNG, JPG and GIF files are allowed.");
      } else {
        setErrorMsg(first?.message || "Couldn't accept that file.");
      }
    },
  });

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setErrorMsg("Please choose a file first.");
      return;
    }
    setClip(true);
    try {
      const body = new FormData();
      body.append("profilePic", file);
      const res = await axios.patch("/user/profile-pic", body, {
        headers: {
          Authorization: `Bearer ${userData?.accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      });
      const newUrl = res.data.responseData;
      localStorage.setItem("profilePicture", JSON.stringify(newUrl));
      try {
        const stored = JSON.parse(localStorage.getItem("userData") || "null");
        if (stored && typeof stored === "object") {
          stored.profilePicture = newUrl;
          localStorage.setItem("userData", JSON.stringify(stored));
        }
      } catch {
        /* ignore corrupt userData */
      }
      setClip(false);
      enableStatus(
        "Picture Updated",
        "Your profile picture has been updated.",
        "bg-green-600",
      );
      setDep?.();
      setTimeout(() => onCancel?.(), 1500);
    } catch (error) {
      setClip(false);
      enableStatus(
        "Oops!",
        error.response?.data?.responseMessage ||
          "Couldn't upload that picture. Please try again.",
        "bg-red-600",
      );
    }
  };

  return (
    <form onSubmit={handleUpload} className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
      <div className="text-center">
        <h2 className="text-base font-semibold text-gray-900">
          Upload your image
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          PNG, JPG and GIF files, up to 50 MB.
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`mt-6 border-2 border-dashed rounded-lg px-6 py-8 cursor-pointer transition ${
          isDragActive ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-green-400"
        }`}
      >
        <input {...getInputProps()} />
        {previewUrl ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-24 h-24 rounded-full object-cover border border-gray-200"
            />
            <div className="text-sm text-gray-700 text-center break-all">
              {file.name}
            </div>
            <div className="text-xs text-gray-400">Click to choose another</div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 12V4m0 0L8 8m4-4l4 4" />
            </svg>
            <div className="mt-3 text-gray-700">
              Drop your file here or{" "}
              <span className="text-green-600 font-semibold">browse</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">
              Maximum size: 50 MB
            </div>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="mt-3 text-sm text-red-500 text-center">{errorMsg}</div>
      )}

      <div className="flex gap-3 mt-6">
        <button
          type="button"
          onClick={onCancel}
          disabled={clip}
          className="flex-1 px-4 py-3 text-sm font-medium uppercase tracking-wide text-red-500 border border-red-500 rounded-md hover:bg-red-500 hover:text-white disabled:opacity-60 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={clip || !file}
          className="flex-1 px-4 py-3 text-sm font-medium uppercase tracking-wide text-white bg-green-500 hover:bg-green-600 disabled:opacity-60 rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          {clip ? <ClipLoader color="#FFFFFF" loading size={18} /> : "Upload"}
        </button>
      </div>
    </form>
  );
};
