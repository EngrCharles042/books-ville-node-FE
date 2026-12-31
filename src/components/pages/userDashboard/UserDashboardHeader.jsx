import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Modal from "react-modal";
import axios from "../../../api/axios.jsx";
import { useConfig } from "../../../hooks/useConfig.js";
import { ProfilePopUp } from "../../../utils/ProfilePopUp.jsx";
import { NotificationCard } from "../../../utils/NotificationCard.jsx";
import dot from "../../../assets/images/greendot.png";

const FALLBACK_AVATAR =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%2322c55e'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18' font-weight='600'%3EU%3C/text%3E%3C/svg%3E";

const navLinks = [
  { to: "/user-dashboard", label: "Home", end: true },
  { to: "/user-dashboard/categories", label: "Categories" },
  { to: "/user-dashboard/cart", label: "Cart" },
];

const linkCls = ({ isActive }) =>
  `text-base lg:text-lg font-medium transition rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-500 ${
    isActive ? "text-green-500" : "text-black hover:text-green-500"
  }`;

export const UserDashboardHeader = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  userData,
  setGeneralSearch,
  setQuery,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const [newNotification, setNewNotification] = useState(false);
  const [search, setSearch] = useState("");

  const lastSeenRef = useRef(null);
  const profileBtnRef = useRef(null);
  const profilePanelRef = useRef(null);

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  // Debounced search → parent
  useEffect(() => {
    setQuery(search);
    const handle = setTimeout(() => {
      setGeneralSearch(search.trim().length > 0);
    }, 400);
    return () => clearTimeout(handle);
  }, [search, setQuery, setGeneralSearch]);

  // Poll for notifications, once a minute. Only toast when the timestamp
  // actually changes vs. the last one we rendered.
  useEffect(() => {
    let cancelled = false;
    const fetchNotification = async () => {
      try {
        const res = await axios.get("/notifications", useConfig());
        if (cancelled) return;
        const data = res.data?.responseData ?? res.data;
        setNotification(data);
        if (
          lastSeenRef.current &&
          data?.dateCreated &&
          data.dateCreated !== lastSeenRef.current
        ) {
          setNewNotification(true);
          enableStatus("New Notification", "You have a new notification", "bg-green-600");
        }
        lastSeenRef.current = data?.dateCreated ?? lastSeenRef.current;
      } catch {
        /* swallow — notification polling shouldn't annoy the user with errors */
      }
    };
    fetchNotification();
    const id = setInterval(fetchNotification, 60000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close profile menu on outside click / escape
  useEffect(() => {
    if (!profileOpen) return;
    const onDown = (e) => {
      if (
        profilePanelRef.current &&
        !profilePanelRef.current.contains(e.target) &&
        !profileBtnRef.current?.contains(e.target)
      ) {
        setProfileOpen(false);
      }
    };
    const onKey = (e) => e.key === "Escape" && setProfileOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [profileOpen]);

  const openNotification = () => {
    setNotificationOpen(true);
    setNewNotification(false);
  };

  return (
    <header className="w-full border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-6 py-3 lg:py-4">
        <div className="flex items-center justify-between gap-3">
          <Link to="/user-dashboard" className="flex items-center gap-2 shrink-0">
            <img
              src="/images/landing/image-1@2x.png"
              className="w-9 h-9 object-contain"
              alt="BooksVille logo"
            />
            <span className="text-lg font-semibold hidden sm:inline">
              <span className="text-black">Books</span>
              <span className="text-green-500">Ville</span>
            </span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Author, Title or Series"
              aria-label="Search books"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-5" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkCls}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openNotification}
              className="relative p-2 text-gray-600 hover:text-green-500 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              aria-label="Notifications"
            >
              {newNotification && (
                <img
                  src={dot}
                  className="absolute top-1 right-1 w-2.5 h-2.5"
                  alt=""
                  aria-hidden="true"
                />
              )}
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.17V11a6 6 0 00-5-5.92V4a1 1 0 10-2 0v1.08A6 6 0 006 11v3.17c0 .53-.21 1.04-.59 1.42L4 17h5m6 0a3 3 0 11-6 0" />
              </svg>
            </button>

            <div className="relative">
              <button
                ref={profileBtnRef}
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                aria-label="Profile menu"
                aria-expanded={profileOpen}
              >
                <img
                  src={userData?.profilePicture || FALLBACK_AVATAR}
                  onError={(e) => (e.currentTarget.src = FALLBACK_AVATAR)}
                  className="w-9 h-9 rounded-full object-cover border border-gray-200"
                  alt="Profile"
                />
              </button>
              {profileOpen && (
                <div
                  ref={profilePanelRef}
                  className="absolute right-0 top-full mt-2 z-50"
                >
                  <ProfilePopUp handleProfilePop={() => setProfileOpen(false)} />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-black hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden pt-3 pb-1 mt-3 border-t border-gray-100 flex flex-col gap-1">
            <div className="md:hidden mb-3 relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Author, Title or Series"
                aria-label="Search books"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-base font-medium transition ${
                    isActive ? "bg-green-50 text-green-500" : "text-black hover:bg-gray-100"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={notificationOpen}
        onRequestClose={() => setNotificationOpen(false)}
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
            maxWidth: "28rem",
            background: "transparent",
            border: "none",
            padding: 0,
            overflow: "visible",
          },
        }}
      >
        <NotificationCard
          statusColor="bg-green-500"
          statusTitle="Notification"
          message={notification?.message || "No notifications yet."}
          onClose={() => setNotificationOpen(false)}
        />
      </Modal>
    </header>
  );
};
