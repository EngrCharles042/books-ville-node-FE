import { useId, useState } from "react";
import Modal from "react-modal";
import { SubscriptionPayment } from "../../payment/SubscriptionPayment.jsx";

const TONES = {
  gray: {
    header: "bg-gray-300 text-gray-800",
    border: "border-gray-300",
    button: "bg-gray-700 hover:bg-gray-800",
  },
  green: {
    header: "bg-green-500 text-white",
    border: "border-green-500",
    button: "bg-green-500 hover:bg-green-600",
  },
  dark: {
    header: "bg-gray-700 text-white",
    border: "border-gray-700",
    button: "bg-gray-900 hover:bg-black",
  },
};

const FEATURE_LABELS = {
  unlimitedAccess: "Unlimited Access",
  offlineReading: "Offline Reading",
  exclusiveDeals: "Exclusive Deals and Discounts",
  specialSupport: "Special Support",
  onlineReading: "Online Reading",
  reviews: "Reviews and Ratings",
};

const Check = ({ active }) => (
  <span
    className={`w-5 h-5 rounded shrink-0 flex items-center justify-center border ${
      active ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-300 text-gray-300"
    }`}
    aria-hidden="true"
  >
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
  </span>
);

export const PricingCard = ({
  title,
  emoji,
  price,
  description,
  tone = "gray",
  headerLabel,
  plan,
  planKey,
  features,
  isCurrentSubscription,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [open, setOpen] = useState(false);
  const toneStyles = TONES[tone] ?? TONES.gray;
  const uid = useId();

  return (
    <div
      className={`shadow-md bg-white flex flex-col rounded-md border-2 ${toneStyles.border} overflow-hidden transition hover:shadow-xl hover:-translate-y-1`}
    >
      <div
        className={`${toneStyles.header} text-center text-sm font-semibold py-2`}
      >
        {headerLabel}
      </div>

      <div className="flex flex-col p-6">
        <h3 className="text-2xl font-semibold text-black">
          {title} <span aria-hidden="true">{emoji}</span>
        </h3>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-black text-sm font-semibold">₦</span>
          <span className="text-black text-3xl font-bold">
            {price.toLocaleString()}
          </span>
          <span className="text-black text-sm font-semibold">/month</span>
        </div>
        <p className="min-h-[5rem] text-black text-xs leading-5 tracking-wide mt-4">
          {description}
        </p>

        {isCurrentSubscription ? (
          <div className="mt-5 py-3 rounded-md text-center text-sm font-semibold text-green-700 bg-green-50 border border-green-200">
            Your current plan
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`mt-5 py-3 rounded-md text-white text-sm font-semibold ${toneStyles.button} transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
          >
            Subscribe
          </button>
        )}

        <div className="text-green-500 text-sm font-semibold mt-6 mb-3">
          Core Features
        </div>

        <ul className="flex flex-col gap-2">
          {Object.entries(FEATURE_LABELS).map(([key, label]) => (
            <li key={key} className="flex items-center gap-2 text-black text-xs font-semibold">
              <Check active={!!features?.[key]} />
              <span className={features?.[key] ? "" : "text-gray-400"}>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        isOpen={open}
        onRequestClose={() => setOpen(false)}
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
            maxWidth: "36rem",
            background: "transparent",
            borderRadius: "0.75rem",
            padding: 0,
            border: "none",
            overflow: "visible",
          },
        }}
      >
        <SubscriptionPayment
          price={price}
          subscription={planKey}
          handleStatus={handleStatus}
          setStatusTitle={setStatusTitle}
          setStatusMessage={setStatusMessage}
          setStatusColor={setStatusColor}
          handleBuy={() => setOpen(false)}
        />
      </Modal>
    </div>
  );
};
