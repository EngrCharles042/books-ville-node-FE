import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Categories", to: "/user-dashboard/categories" },
  { label: "Cart", to: "/user-dashboard/cart" },
  { label: "Services", to: "/" },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/user-dashboard/categories?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="w-full border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-6 py-4 lg:py-6">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/images/landing/image-1@2x.png"
              className="w-10 h-10 object-contain mr-2"
              alt="BooksVille logo"
            />
            <span className="text-xl font-semibold">
              <span className="text-black">Books</span>
              <span className="text-green-500">Ville</span>
            </span>
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl mx-4"
            role="search"
          >
            <div className="relative w-full">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by Author, Title or Series"
                className="w-full pl-11 pr-4 py-2.5 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                aria-label="Search books"
              />
            </div>
          </form>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-base font-medium text-black hover:text-green-500 focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-1 py-1 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/signup"
              className="text-green-500 hover:bg-green-50 text-sm font-semibold whitespace-nowrap border border-green-500 px-5 py-2.5 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Sign Up
            </Link>
            <Link
              to="/login"
              className="text-white hover:bg-green-600 text-sm font-semibold whitespace-nowrap bg-green-500 px-6 py-2.5 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Log In
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 text-black hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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

        {menuOpen && (
          <div className="md:hidden mt-4 pb-2 border-t border-gray-100 pt-4">
            <form onSubmit={handleSearch} role="search" className="mb-4">
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by Author, Title or Series"
                  className="w-full pl-11 pr-4 py-2.5 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                  aria-label="Search books"
                />
              </div>
            </form>

            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium text-black hover:bg-gray-100 px-3 py-2 rounded-lg transition"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex gap-3 mt-4">
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center text-green-500 hover:bg-green-50 text-sm font-semibold border border-green-500 px-4 py-2.5 rounded-xl transition"
              >
                Sign Up
              </Link>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center text-white hover:bg-green-600 text-sm font-semibold bg-green-500 px-4 py-2.5 rounded-xl transition"
              >
                Log In
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
