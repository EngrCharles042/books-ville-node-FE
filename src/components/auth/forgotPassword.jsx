import { useState } from "react";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import axios from "../../api/axios.jsx";
import { AuthLayout } from "./AuthLayout.jsx";

export const ForgotPassword = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [clip, setClip] = useState(false);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ email: "" });

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setClip(true);
    try {
      await axios.post("/auth/user-forgot-password", formData);
      setClip(false);
      setSent(true);
      enableStatus(
        "Check your email",
        "Reset instructions have been sent to your email.",
        "bg-green-600",
      );
    } catch (error) {
      setClip(false);
      enableStatus(
        "Oops!",
        error.response?.data?.responseMessage ||
          "Something went wrong. Please try again.",
        "bg-red-600",
      );
    }
  };

  return (
    <AuthLayout
      title="Reset your password"
      footer={
        <>
          Go back to{" "}
          <Link to="/login" className="font-semibold text-green-500 hover:underline">
            Sign In
          </Link>
        </>
      }
    >
      {sent ? (
        <div className="flex flex-col gap-4 text-center">
          <div className="bg-green-100 border border-green-300 text-green-800 p-3 rounded-lg text-sm">
            If an account exists for <span className="font-semibold">{formData.email}</span>,
            we've sent reset instructions.
          </div>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="text-sm text-green-600 hover:underline"
          >
            Use a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <p className="text-sm text-gray-500 text-center">
            Enter your email and we'll send you instructions to reset your password.
          </p>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium text-neutral-800">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              className="w-full text-black text-base rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={clip}
            className="h-11 flex justify-center items-center bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {clip ? <ClipLoader color="#FFFFFF" loading size={20} /> : "Send reset instructions"}
          </button>
        </form>
      )}
    </AuthLayout>
  );
};
