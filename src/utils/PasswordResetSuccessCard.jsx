import { Link } from "react-router-dom";

export const PasswordResetSuccessCard = ({ email }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70">
      <div className="bg-white w-full max-w-md rounded-xl p-6 sm:p-8 text-center flex flex-col gap-5 shadow-xl">
        <h2 className="text-xl font-semibold text-gray-900">
          Password reset successful
        </h2>
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/19c4704662bf4298512434cd2f9ae99ce475faee0af7147f1a0009aacffa11fa?apiKey=ecb6ce71cdf4467d9335c2f7dc302a16&"
          className="w-24 h-24 mx-auto object-contain"
          alt=""
        />
        <p className="text-sm text-gray-600">
          A confirmation email was sent to{" "}
          <span className="font-semibold text-gray-900 break-all">{email}</span>.
        </p>
        <Link
          to="/login"
          className="transition hover:bg-green-600 bg-green-500 p-3 rounded-xl text-white font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Return to Login
        </Link>
      </div>
    </div>
  );
};
