import { useNavigate } from "react-router-dom";

export const UpgradeOrBuy = ({ handleCloseModal, handlePurchaseBook }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-xl rounded-xl w-full p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl md:text-2xl font-semibold text-black">
          Purchase or Upgrade
        </h2>
        <button
          type="button"
          onClick={handleCloseModal}
          className="p-1 -m-1 text-gray-400 hover:text-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Choose how you want to read this book.
      </p>

      <div className="flex flex-col gap-3 mt-6">
        <button
          type="button"
          onClick={handlePurchaseBook}
          className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Purchase this book
        </button>

        <button
          type="button"
          onClick={() => {
            handleCloseModal?.();
            navigate("/user-dashboard/subscription");
          }}
          className="w-full border-2 border-green-500 text-green-600 hover:bg-green-50 text-sm font-semibold px-4 py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Upgrade subscription
        </button>
      </div>

      <button
        type="button"
        onClick={handleCloseModal}
        className="block mx-auto mt-4 text-sm text-gray-500 hover:text-gray-700 underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
      >
        Cancel
      </button>
    </div>
  );
};
