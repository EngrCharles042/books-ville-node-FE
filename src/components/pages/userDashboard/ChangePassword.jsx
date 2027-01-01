import { useState } from "react";
import { ClipLoader } from "react-spinners";
import axios from "../../../api/axios.jsx";
import { useData } from "../../../hooks/useData.js";
import { PasswordInput } from "../../auth/PasswordInput.jsx";

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=])[A-Za-z\d!@#$%^&*()\-_+=]{8,}$/;

export const ChangePassword = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const { userData } = useData();

  const enableStatus = (title, message, color) => {
    setStatusTitle?.(title);
    setStatusMessage?.(message);
    setStatusColor?.(color);
    handleStatus?.();
  };

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [clip, setClip] = useState(false);

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const newPasswordValid =
    formData.newPassword.length === 0 || PASSWORD_REGEX.test(formData.newPassword);
  const confirmValid =
    formData.confirmNewPassword.length === 0 ||
    formData.newPassword === formData.confirmNewPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!PASSWORD_REGEX.test(formData.newPassword)) {
      enableStatus(
        "Password problem",
        "New password doesn't meet the requirements.",
        "bg-red-600",
      );
      return;
    }
    if (formData.newPassword !== formData.confirmNewPassword) {
      enableStatus(
        "Password problem",
        "The confirmation doesn't match your new password.",
        "bg-red-600",
      );
      return;
    }

    setClip(true);
    try {
      await axios.patch("/user/change-password", formData, {
        headers: { Authorization: `Bearer ${userData?.accessToken}` },
      });
      setClip(false);
      enableStatus(
        "Password Updated",
        "Your password has been changed successfully.",
        "bg-green-600",
      );
      setFormData({ oldPassword: "", newPassword: "", confirmNewPassword: "" });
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
    <form onSubmit={handleSubmit} className="flex flex-col w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mt-8">Password</h2>
      <p className="text-sm text-gray-500 mt-1">Change your password</p>

      <div className="flex flex-col gap-4 mt-6">
        <PasswordInput
          id="old-password"
          name="oldPassword"
          label="Old Password"
          value={formData.oldPassword}
          onChange={handleChange}
          autoComplete="current-password"
        />

        <PasswordInput
          id="new-password"
          name="newPassword"
          label="New Password"
          value={formData.newPassword}
          onChange={handleChange}
          autoComplete="new-password"
          error={
            !newPasswordValid
              ? "Must have 8+ characters with upper, lower, number, and one of !@#$%^&*()_+="
              : undefined
          }
        />

        <PasswordInput
          id="confirm-new-password"
          name="confirmNewPassword"
          label="Confirm New Password"
          value={formData.confirmNewPassword}
          onChange={handleChange}
          autoComplete="new-password"
          error={!confirmValid ? "Passwords don't match" : undefined}
        />
      </div>

      <button
        type="submit"
        disabled={clip}
        className="h-11 mt-6 flex justify-center items-center bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold rounded-lg transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        {clip ? <ClipLoader color="#FFFFFF" loading size={20} /> : "Save"}
      </button>
    </form>
  );
};
