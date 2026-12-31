import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import axios from "../../api/axios.jsx";
import { PasswordResetSuccessCard } from "../../utils/PasswordResetSuccessCard.jsx";
import { AuthLayout } from "./AuthLayout.jsx";
import { PasswordInput } from "./PasswordInput.jsx";

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=])[A-Za-z\d!@#$%^&*()\-_+=]{8,}$/;

export const ResetPassword = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const [successCard, setSuccessCard] = useState(false);
  const [clip, setClip] = useState(false);
  const [formData, setFormData] = useState({
    token,
    newPassword: "",
    confirmNewPassword: "",
  });

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const passwordValid =
    formData.newPassword.length === 0 ||
    PASSWORD_REGEX.test(formData.newPassword);
  const confirmValid =
    formData.confirmNewPassword.length === 0 ||
    formData.newPassword === formData.confirmNewPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !PASSWORD_REGEX.test(formData.newPassword) ||
      formData.newPassword !== formData.confirmNewPassword
    ) {
      enableStatus(
        "Password problem",
        "Your passwords don't meet the requirements or don't match.",
        "bg-red-600",
      );
      return;
    }

    setClip(true);
    try {
      await axios.post("/auth/user-reset-forgot-password", formData);
      setClip(false);
      enableStatus(
        "Congratulations",
        "Password has been reset successfully.",
        "bg-green-600",
      );
      setSuccessCard(true);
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
    <>
      {successCard && <PasswordResetSuccessCard email={email} />}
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
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <PasswordInput
            id="newPassword"
            name="newPassword"
            label="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            autoComplete="new-password"
            error={
              !passwordValid
                ? "Must have 8+ characters with upper, lower, number, and one of !@#$%^&*()_+="
                : undefined
            }
          />

          <PasswordInput
            id="confirmNewPassword"
            name="confirmNewPassword"
            label="Confirm New Password"
            value={formData.confirmNewPassword}
            onChange={handleChange}
            autoComplete="new-password"
            error={!confirmValid ? "Passwords don't match" : undefined}
          />

          <button
            type="submit"
            disabled={clip}
            className="h-11 flex justify-center items-center bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {clip ? <ClipLoader color="#FFFFFF" loading size={20} /> : "Reset my Password"}
          </button>
        </form>
      </AuthLayout>
    </>
  );
};
