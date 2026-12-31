import { Link } from "react-router-dom";
import logo from "../../assets/images/landingPageImages/booksvillelogo.png";
import authImage from "../../assets/images/authImage.svg";

export const AuthLayout = ({ title, children, footer }) => {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-emerald-50 items-center justify-center p-8">
        <img
          src={authImage}
          alt=""
          className="max-w-full max-h-[80vh] object-contain"
        />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center bg-emerald-200 px-4 sm:px-6 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center justify-center gap-2 mb-6">
            <img
              src={logo}
              alt="BooksVille logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-xl font-semibold">
              <span className="text-black">Books</span>
              <span className="text-green-500">Ville</span>
            </span>
          </Link>

          <div className="bg-white rounded-xl shadow-lg px-6 sm:px-10 py-8">
            <h1 className="text-center text-2xl font-bold text-gray-900 mb-6">
              {title}
            </h1>
            {children}
            {footer && (
              <div className="text-center text-sm mt-6 text-gray-500">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
