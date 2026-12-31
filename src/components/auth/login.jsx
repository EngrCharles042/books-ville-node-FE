import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "../../api/axios.jsx";
import { useEncryption } from "../../hooks/useEncryption.js";
import { AuthLayout } from "./AuthLayout.jsx";
import { PasswordInput } from "./PasswordInput.jsx";

export const Login = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [verified, setVerified] = useState(true);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [clip, setClip] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const googleLogin = useGoogleLogin({
    onSuccess: () => {
      enableStatus(
        "Login Successful",
        "You have logged in successfully",
        "bg-green-600",
      );
      setTimeout(() => navigate("/user-dashboard"), 1500);
    },
    onError: () =>
      enableStatus(
        "Oops!",
        "Google sign-in failed. Please try again.",
        "bg-red-600",
      ),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!verified && !resendSuccess) return;

    setClip(true);
    try {
      const payload = {
        email: formData.email,
        password: `${useEncryption(formData.password)}`,
      };
      const result = await axios.post("/auth/login", payload);
      setClip(false);

      if (result.data.responseMessage === "notVerified") {
        setVerified(false);
        setTimeout(() => setVerified(true), 6000);
        return;
      }

      localStorage.setItem(
        "userData",
        JSON.stringify(result.data.responseData),
      );
      localStorage.setItem(
        "subscription",
        JSON.stringify(result.data.responseData.subscription),
      );
      localStorage.setItem(
        "profilePicture",
        JSON.stringify(result.data.responseData.profilePicture),
      );

      enableStatus(
        "Login Successful",
        "You have logged in successfully",
        "bg-green-600",
      );

      setTimeout(() => {
        if (result.data.responseData.role === "ADMIN") navigate("/admin-dashboard");
        else navigate("/user-dashboard");
      }, 1500);
    } catch (error) {
      setClip(false);
      enableStatus(
        "Oops!",
        error.response?.data?.responseMessage ||
          "Login failed. Please check your inputs and try again.",
        "bg-red-600",
      );
    }
  };

  const handleResendVerification = async () => {
    try {
      await axios.post("/auth/resend-verification", { email: formData.email });
      setResendSuccess(true);
      setVerified(true);
      setTimeout(() => setResendSuccess(false), 3000);
    } catch {
      enableStatus(
        "Oops!",
        "Could not resend verification mail.",
        "bg-red-600",
      );
    }
  };

  return (
    <AuthLayout
      title="Welcome back to BooksVille"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-green-500 hover:underline">
            Sign up here
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {!verified && !resendSuccess && (
          <div className="bg-red-100 border border-red-300 text-red-800 p-3 rounded-lg text-sm">
            <p>Your account hasn't been verified yet. Please check your email.</p>
            <button
              type="button"
              onClick={handleResendVerification}
              className="mt-2 w-full text-center bg-red-600 hover:bg-red-700 text-white rounded-md py-2 text-sm font-medium transition"
            >
              Resend verification mail
            </button>
          </div>
        )}
        {resendSuccess && (
          <div className="bg-green-100 border border-green-300 text-green-800 p-3 rounded-lg text-sm text-center">
            Verification mail sent again.
          </div>
        )}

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

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="current-password"
        />

        <Link
          to="/forgot-password"
          className="self-start text-sm text-green-500 hover:underline underline-offset-2"
        >
          Forgot password?
        </Link>

        <button
          type="submit"
          disabled={clip}
          className="h-11 flex justify-center items-center bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          {clip ? <ClipLoader color="#FFFFFF" loading size={20} /> : "Log In"}
        </button>

        <div className="flex items-center gap-3 my-2">
          <div className="h-px bg-gray-200 flex-1" />
          <span className="text-xs text-gray-400 uppercase">or</span>
          <div className="h-px bg-gray-200 flex-1" />
        </div>

        <button
          type="button"
          onClick={() => googleLogin()}
          className="flex items-center justify-center gap-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-600 text-sm font-medium px-4 py-2.5 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/e983b13740a4f6b8c54887c249a551ecbdf922916371d1498c09f3fa03f1f9b1?"
            alt=""
            className="w-5 h-5"
          />
          Sign in with Google
        </button>
      </form>
    </AuthLayout>
  );
};
