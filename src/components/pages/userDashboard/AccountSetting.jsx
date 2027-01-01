import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { FaLock, FaLockOpen } from "react-icons/fa";
import Modal from "react-modal";
import axios from "../../../api/axios.jsx";
import { useData } from "../../../hooks/useData.js";
import { ImageUploadModal } from "./ImageUploadModal.jsx";
import { ChangePassword } from "./ChangePassword.jsx";
import { GoBackButton } from "./Pagination.jsx";

const FALLBACK_AVATAR =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2322c55e'/%3E%3Ctext x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='40' font-weight='600'%3EU%3C/text%3E%3C/svg%3E";

const LockField = ({ id, name, label, value, onChange, locked, onToggleLock, type = "text", autoComplete }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-base font-semibold text-gray-900">
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        disabled={locked}
        className="w-full rounded-lg border border-gray-300 bg-white disabled:bg-gray-100 disabled:text-gray-600 px-4 py-2.5 pr-11 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />
      <button
        type="button"
        onClick={onToggleLock}
        aria-label={locked ? `Unlock ${label.toLowerCase()}` : `Lock ${label.toLowerCase()}`}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
      >
        {locked ? <FaLock /> : <FaLockOpen className="text-green-600" />}
      </button>
    </div>
  </div>
);

export const AccountSetting = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  setDep,
  userData: liveUserData,
  user,
}) => {
  const navigate = useNavigate();
  const { userData: stored } = useData();
  const userData = liveUserData ?? stored;

  const [tab, setTab] = useState("profile");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clip, setClip] = useState(false);
  const [locks, setLocks] = useState({
    firstName: true,
    lastName: true,
    phoneNumber: true,
  });
  const [formData, setFormData] = useState({
    email: userData?.email || "",
    firstName: userData?.firstName || "",
    lastName: userData?.lastName || "",
    phoneNumber: userData?.phoneNumber || "",
  });

  useEffect(() => {
    setFormData((f) => ({
      email: userData?.email || f.email,
      firstName: userData?.firstName || f.firstName,
      lastName: userData?.lastName || f.lastName,
      phoneNumber: userData?.phoneNumber || f.phoneNumber,
    }));
  }, [userData?.email, userData?.firstName, userData?.lastName, userData?.phoneNumber]);

  const statusProps = {
    handleStatus,
    setStatusTitle,
    setStatusMessage,
    setStatusColor,
  };

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const toggleLock = (name) =>
    setLocks((l) => ({ ...l, [name]: !l[name] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setClip(true);
    try {
      await axios.put("/user/account-info", formData, {
        headers: { Authorization: `Bearer ${userData?.accessToken}` },
      });
      setClip(false);
      enableStatus(
        "Update Successful",
        "Your contact information has been updated.",
        "bg-green-600",
      );
      setLocks({ firstName: true, lastName: true, phoneNumber: true });
      setDep?.();
    } catch (error) {
      setClip(false);
      enableStatus(
        "Oops!",
        error.response?.data?.responseMessage ||
          "Couldn't update your info. Please try again.",
        "bg-red-600",
      );
    }
  };

  const tabClass = (name) =>
    `px-4 py-3 text-sm md:text-base font-medium transition border-b-2 -mb-px ${
      tab === name
        ? "text-green-600 border-green-500"
        : "text-gray-700 border-transparent hover:text-green-600 hover:border-green-200"
    } focus:outline-none focus:ring-2 focus:ring-green-500 rounded-t`;

  return (
    <div className="container mx-auto max-w-3xl px-4 lg:px-6 py-6 md:py-10">
      {user !== "admin" && <GoBackButton onClick={() => navigate(-1)} />}

      <div className="flex gap-2 border-b border-gray-200 mt-6">
        <button
          type="button"
          onClick={() => setTab("profile")}
          className={tabClass("profile")}
        >
          Edit Profile
        </button>
        <button
          type="button"
          onClick={() => setTab("password")}
          className={tabClass("password")}
        >
          Change Password
        </button>
      </div>

      {tab === "profile" ? (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mt-8 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Account</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your BooksVille account
            </p>
          </div>

          <div className="relative w-24 h-24 mx-auto">
            <img
              src={userData?.profilePicture || FALLBACK_AVATAR}
              onError={(e) => (e.currentTarget.src = FALLBACK_AVATAR)}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border border-gray-200"
            />
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label="Change profile picture"
              className="absolute bottom-0 right-0 bg-green-500 hover:bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-base font-semibold text-gray-900">
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                disabled
                className="w-full rounded-lg border border-gray-300 bg-gray-100 text-gray-600 px-4 py-2.5 pr-11"
              />
              <FaLock
                aria-hidden="true"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5"
              />
            </div>
          </div>

          <LockField
            id="first-name"
            name="firstName"
            label="First Name"
            value={formData.firstName}
            onChange={handleChange}
            locked={locks.firstName}
            onToggleLock={() => toggleLock("firstName")}
            autoComplete="given-name"
          />

          <LockField
            id="last-name"
            name="lastName"
            label="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            locked={locks.lastName}
            onToggleLock={() => toggleLock("lastName")}
            autoComplete="family-name"
          />

          <LockField
            id="phone-number"
            name="phoneNumber"
            label="Phone Number"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleChange}
            locked={locks.phoneNumber}
            onToggleLock={() => toggleLock("phoneNumber")}
            autoComplete="tel"
          />

          <button
            type="submit"
            disabled={clip}
            className="h-11 mt-2 flex justify-center items-center bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold rounded-lg transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {clip ? <ClipLoader color="#FFFFFF" loading size={20} /> : "Save"}
          </button>
        </form>
      ) : (
        <ChangePassword {...statusProps} />
      )}

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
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
            background: "transparent",
            border: "none",
            padding: 0,
            overflow: "visible",
          },
        }}
      >
        <ImageUploadModal
          setDep={setDep}
          onCancel={() => setIsModalOpen(false)}
          {...statusProps}
        />
      </Modal>
    </div>
  );
};
