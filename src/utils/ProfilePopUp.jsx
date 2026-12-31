import { Link, useNavigate } from "react-router-dom";

const items = [
  {
    to: "/user-dashboard/profile",
    label: "Account Setting",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13 13 0 0112 15c2.5 0 4.847.7 6.879 1.921M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    to: "/user-dashboard/subscription",
    label: "Subscriptions",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    to: "/user-dashboard/saved-books",
    label: "My Saved books",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
  },
  {
    to: "/user-dashboard/purchased-books",
    label: "My Purchased books",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

export const ProfilePopUp = ({ handleProfilePop }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("subscription");
    localStorage.removeItem("profilePicture");
    handleProfilePop?.();
    navigate("/");
  };

  return (
    <div className="shadow-lg bg-white rounded-lg w-56 p-2 border border-gray-100">
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onClick={handleProfilePop}
          className="flex items-center gap-3 p-2 rounded-md text-sm text-zinc-700 hover:bg-green-50 hover:text-green-700 transition focus:outline-none focus:bg-green-50"
        >
          <span className="text-zinc-500">{item.icon}</span>
          <span>{item.label}</span>
        </Link>
      ))}

      <button
        type="button"
        onClick={handleLogout}
        className="w-full flex items-center gap-3 p-2 rounded-md text-sm text-red-500 hover:bg-red-50 transition focus:outline-none focus:bg-red-50"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span>Logout</span>
      </button>
    </div>
  );
};
