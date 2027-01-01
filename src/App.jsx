import "./App.css";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { StatusCard } from "./utils/StatusCard.jsx";
import { LandingPage } from "./components/pages/landing/LandingPage.jsx";
import { Login } from "./components/auth/login.jsx";
import { SignUp } from "./components/auth/signUp.jsx";
import { ForgotPassword } from "./components/auth/forgotPassword.jsx";
import { ResetPassword } from "./components/auth/resetPassword.jsx";
import { OAuthSuccess } from "./components/auth/OAuthSuccess.jsx";
import { UserDashboardPage } from "./components/pages/userDashboard/UserDashboardPage.jsx";
import { AdminDashboard } from "./components/pages/admin/AdminDashboard.jsx";
import { PaymentOptions } from "./components/payment/PaymentOptions.jsx";

function App() {
  const [status, setStatus] = useState("");
  const [statusTitle, setStatusTitle] = useState("Congratulations");
  const [statusMessage, setStatusMessage] = useState(
    "Your registration was successful",
  );
  const [statusColor, setStatusColor] = useState("bg-green-600");

  const handleStatus = () => {
    setStatus("slide-in");
    setTimeout(() => setStatus(""), 2500);
  };

  const statusProps = {
    handleStatus,
    setStatusTitle,
    setStatusMessage,
    setStatusColor,
  };

  return (
    <div className="min-h-screen" style={{ overflowX: "hidden" }}>
      <StatusCard
        statusStyle={status}
        statusTitle={statusTitle}
        message={statusMessage}
        statusColor={statusColor}
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login {...statusProps} />} />
        <Route path="/signup" element={<SignUp {...statusProps} />} />
        <Route path="/forgot-password" element={<ForgotPassword {...statusProps} />} />
        <Route path="/reset-password" element={<ResetPassword {...statusProps} />} />
        <Route path="/oauth-success" element={<OAuthSuccess {...statusProps} />} />

        <Route path="/admin-dashboard/*" element={<AdminDashboard {...statusProps} />} />
        <Route path="/user-dashboard/*" element={<UserDashboardPage {...statusProps} />} />

        <Route path="/flutterwave-payment" element={<PaymentOptions />} />
      </Routes>
    </div>
  );
}

export default App;
