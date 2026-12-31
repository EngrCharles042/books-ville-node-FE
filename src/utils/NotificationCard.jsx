export const NotificationCard = ({ message, statusTitle, statusColor, onClose }) => {
  return (
    <div className="bg-white w-full max-w-md rounded-lg shadow-xl p-4">
      <div className="flex gap-3">
        <div className={`${statusColor} w-[5px] shrink-0 rounded-sm`} />
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="text-neutral-800 text-sm font-bold leading-5">
              {statusTitle}
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 p-1 -m-1 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-label="Close notification"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <div className="text-neutral-800 text-sm leading-5 break-words mt-1">
            {message}
          </div>
        </div>
      </div>
    </div>
  );
};
