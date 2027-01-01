import { Link, useNavigate } from "react-router-dom";

export const AdminProfilePopUp = ({ handleProfilePop }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("subscription");
    localStorage.removeItem("profilePicture");
    navigate("/");
  };

  return (
    <div className="bg-white rounded-lg shadow-xl border border-gray-100 w-52 py-2">
      <Link
        to="/admin-dashboard/profile"
        onClick={handleProfilePop}
        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-gray-50 transition focus:outline-none focus:bg-gray-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
        <span>Account Settings</span>
      </Link>

      <button
        type="button"
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition focus:outline-none focus:bg-red-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span>Logout</span>
      </button>
    </div>
  );
};
