import logo from "../../assets/images/landingPageImages/booksvillelogo.png";
import fLogo from "../../assets/images/payment/flutterwaveLogo.png";
import pLogo from "../../assets/images/payment/paystackLogo.png";
import { useFlutterwave, closePaymentModal } from "flutterwave-react-v3";
import PayStackPop from "@paystack/inline-js";
import axios from "../../api/axios.jsx";

export const CheckoutPayment = ({
  handleBuy,
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
  books,
  totalPrice,
  dep,
}) => {
  const enableStatus = (title, message, color) => {
    setStatusTitle(title);
    setStatusMessage(message);
    setStatusColor(color);
    handleStatus();
  };

  const userData = JSON.parse(localStorage.getItem("userData") || "null");
  const amountMinor = (totalPrice || 0) * 100;

  const handleSuccessfulPayment = async (transaction, url) => {
    try {
      await axios.post(
        `/transaction/${url}`,
        { ...transaction, books },
        { headers: { Authorization: `Bearer ${userData?.accessToken}` } },
      );
      enableStatus(
        "Payment successful",
        "Your payment was successful.",
        "bg-green-600",
      );
      handleBuy();
      dep?.();
    } catch {
      enableStatus(
        "Oops!",
        "Something went wrong. Please try again later.",
        "bg-red-600",
      );
    }
  };

  const flutterWavePublicKey = import.meta.env.VITE_FLUTTER_PUBLIC_KEY;
  const payStackPublicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

  const payWithPaystack = () => {
    const payStack = new PayStackPop();
    payStack.newTransaction({
      key: payStackPublicKey,
      amount: amountMinor,
      email: userData?.email,
      firstname: userData?.firstName,
      lastname: userData?.lastName,
      onSuccess(transaction) {
        handleSuccessfulPayment(transaction, "paystack");
      },
      onCancel() {
        enableStatus("Canceled", "You canceled the transaction.", "bg-red-600");
      },
    });
  };

  const config = {
    public_key: flutterWavePublicKey,
    tx_ref: `BV-CART-${userData?.email || "guest"}-${Date.now()}`,
    amount: totalPrice,
    currency: "NGN",
    payment_options: "card, mobilemoney, ussd",
    customer: {
      email: userData?.email,
      phone_number: userData?.phoneNumber,
      name: `${userData?.firstName || ""} ${userData?.lastName || ""}`.trim(),
    },
    customizations: {
      title: "BooksVille",
      description: "Payment for items in cart",
      logo,
    },
  };

  const handleFlutterPayment = useFlutterwave(config);

  const payWithFlutter = () => {
    handleFlutterPayment({
      callback: (response) => {
        handleSuccessfulPayment(response, "flutter");
        closePaymentModal();
      },
      onClose: () => {
        enableStatus("Canceled", "You canceled the transaction.", "bg-red-600");
      },
    });
  };

  return (
    <div className="bg-white shadow-lg mx-auto flex flex-col px-6 md:px-10 py-8 md:py-11 rounded-xl w-full max-w-lg relative">
      <button
        type="button"
        onClick={handleBuy}
        aria-label="Close"
        className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      <div className="text-center text-black text-xl md:text-2xl font-semibold mt-2">
        PAYMENT OPTIONS
      </div>

      <div className="text-center text-neutral-600 text-sm mt-2">
        Total: <span className="font-semibold text-black">₦{Number(totalPrice || 0).toLocaleString()}</span>
      </div>

      <div className="text-neutral-500 text-sm font-medium mt-6">
        Choose your preferred provider
      </div>

      <button
        type="button"
        onClick={payWithFlutter}
        className="mt-3 flex items-center justify-center gap-4 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        <img alt="" src={fLogo} className="w-9 h-9 rounded" />
        <span>Pay with Flutterwave</span>
      </button>

      <button
        type="button"
        onClick={payWithPaystack}
        className="mt-3 flex items-center justify-center gap-4 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-3 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        <img alt="" src={pLogo} className="w-9 h-9 rounded" />
        <span>Pay with Paystack</span>
      </button>

      <button
        type="button"
        onClick={handleBuy}
        className="mt-5 text-sm font-semibold text-green-600 hover:text-green-700 underline self-center focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
      >
        Cancel and go back
      </button>
    </div>
  );
};
