import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import axios from "../../api/axios.jsx";

export const OAuthSuccess = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => {
    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");
    const id = params.get("id");
    const email = params.get("email");
    const role = params.get("role");

    const enableStatus = (title, message, color) => {
      setStatusTitle(title);
      setStatusMessage(message);
      setStatusColor(color);
      handleStatus();
    };

    const fail = () => {
      enableStatus(
        "Oops!",
        "Google sign-in failed. Please try again.",
        "bg-red-600",
      );
      navigate("/login", { replace: true });
    };

    if (!accessToken || !id || !email || !role) {
      fail();
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await axios.get("/user", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (cancelled) return;
        const profile = res.data?.responseData ?? {};

        const userData = {
          accessToken,
          refreshToken,
          id: Number(id),
          email,
          role,
          firstName: profile.firstName ?? "",
          lastName: profile.lastName ?? "",
          subscription: profile.subscription ?? "",
          profilePicture: profile.profilePicture ?? "",
        };

        localStorage.setItem("userData", JSON.stringify(userData));
        localStorage.setItem("subscription", JSON.stringify(userData.subscription));
        localStorage.setItem("profilePicture", JSON.stringify(userData.profilePicture));

        enableStatus(
          "Login Successful",
          "You have logged in successfully",
          "bg-green-600",
        );

        setTimeout(() => {
          navigate(role === "ADMIN" ? "/admin-dashboard" : "/user-dashboard", {
            replace: true,
          });
        }, 800);
      } catch {
        if (!cancelled) fail();
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3 text-center">
        <ClipLoader color="#10b981" size={32} />
        <div className="text-sm text-neutral-700">Signing you in…</div>
      </div>
    </div>
  );
};
