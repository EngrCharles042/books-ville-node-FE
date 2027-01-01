import { useState } from "react";
import PayStackPop from "@paystack/inline-js";
import { closePaymentModal, useFlutterwave } from "flutterwave-react-v3";
import axios from "../../api/axios.jsx";
import logo from "../../assets/images/landingPageImages/booksvillelogo.png";
import fLogo from "../../assets/images/payment/flutterwaveLogo.png";
import pLogo from "../../assets/images/payment/paystackLogo.png";
import { useData } from "../../hooks/useData.js";

export const SubscriptionPayment = ({
  handleBuy,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  price,
  subscription,
}) => {
  const { userData } = useData();
  const [promoCode, setPromoCode] = useState("");

  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const bookPrice = price * 100;

  const persistSubscription = async (transaction) => {
    try {
      await axios.post(`/subscription/${subscription}`, transaction, {
        headers: { Authorization: `Bearer ${userData.accessToken}` },
      });
      enableStatus(
        "Payment successful",
        "Your subscription is now active.",
        "bg-green-600",
      );
      handleBuy();
    } catch {
      enableStatus(
        "Payment saved locally",
        "Payment went through, but we couldn't activate your subscription. Please contact support.",
        "bg-red-600",
      );
    }
  };

  const payStackPublicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;
  const flutterWavePublicKey = import.meta.env.VITE_FLUTTER_PUBLIC_KEY;

  const payWithPaystack = () => {
    const payStack = new PayStackPop();
    payStack.newTransaction({
      key: payStackPublicKey,
      amount: bookPrice,
      email: userData?.email,
      firstname: userData?.firstName,
      lastname: userData?.lastName,
      onSuccess: (transaction) => persistSubscription(transaction),
      onCancel: () =>
        enableStatus(
          "Canceled",
          "You canceled the transaction.",
          "bg-red-600",
        ),
    });
  };

  const config = {
    public_key: flutterWavePublicKey,
    tx_ref: `BV-${userData?.email || "guest"}-${Date.now()}`,
    amount: price,
    currency: "NGN",
    payment_options: "card,mobilemoney,ussd",
    customer: {
      email: userData?.email,
      phone_number: userData?.phoneNumber,
      name:
        userData?.firstName || userData?.lastName
          ? `${userData?.firstName ?? ""} ${userData?.lastName ?? ""}`.trim()
          : "BooksVille customer",
    },
    customizations: {
      title: "BooksVille",
      description: `Subscription (${subscription})`,
      logo,
    },
  };

  const handleFlutterPayment = useFlutterwave(config);

  const payWithFlutter = () => {
    handleFlutterPayment({
      callback: (response) => {
        persistSubscription(response);
        closePaymentModal();
      },
      onClose: () =>
        enableStatus(
          "Canceled",
          "You canceled the transaction.",
          "bg-red-600",
        ),
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl w-full p-6 sm:p-8">
      <h2 className="text-center text-black text-xl sm:text-2xl font-semibold">
        Payment Options
      </h2>

      <label htmlFor="promoCode" className="block text-sm font-medium text-neutral-500 mt-6">
        Promo code (optional)
      </label>
      <input
        id="promoCode"
        type="text"
        value={promoCode}
        onChange={(e) => setPromoCode(e.target.value)}
        placeholder="Add promo code"
        className="w-full text-neutral-700 text-base rounded-lg border border-gray-300 bg-white mt-1.5 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />

      <div className="text-sm font-medium text-neutral-500 mt-6 mb-3">
        Choose a provider
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={payWithFlutter}
          className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          <img
            alt=""
            src={fLogo}
            className="w-8 h-8 rounded object-contain bg-white p-0.5"
          />
          Pay with Flutterwave
        </button>

        <button
          type="button"
          onClick={payWithPaystack}
          className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          <img
            alt=""
            src={pLogo}
            className="w-8 h-8 rounded object-contain bg-white p-0.5"
          />
          Pay with Paystack
        </button>
      </div>

      <button
        type="button"
        onClick={handleBuy}
        className="block mx-auto mt-5 text-sm text-green-500 hover:text-green-600 font-semibold underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded px-2 py-1"
      >
        Cancel and go back
      </button>
    </div>
  );
};
