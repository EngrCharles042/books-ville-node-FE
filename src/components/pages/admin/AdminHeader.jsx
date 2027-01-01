import { useEffect, useRef, useState } from "react";
import { useData } from "../../../hooks/useData.js";
import { AdminProfilePopUp } from "../../../utils/AdminProfilePopUp.jsx";

const FALLBACK_AVATAR =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23e5e7eb'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%239ca3af'/%3E%3Cpath d='M6 36a14 14 0 0 1 28 0' fill='%239ca3af'/%3E%3C/svg%3E";

export const AdminHeader = ({ setGeneralSearch, setQuery, onMenuClick }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const profileRef = useRef(null);

  const { profilePicture } = useData();

  useEffect(() => {
    const handle = setTimeout(() => {
      setQuery(search);
      setGeneralSearch(search.trim().length > 0);
    }, 300);
    return () => clearTimeout(handle);
  }, [search, setQuery, setGeneralSearch]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const onEsc = (e) => e.key === "Escape" && setProfileOpen(false);
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3 px-4 lg:px-6 h-16">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Author, Title or Series"
              className="w-full text-sm text-black bg-white border border-gray-300 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              aria-label="Search books"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
              className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <img
                src={profilePicture || FALLBACK_AVATAR}
                onError={(e) => (e.currentTarget.src = FALLBACK_AVATAR)}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50">
                <AdminProfilePopUp handleProfilePop={() => setProfileOpen(false)} />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
