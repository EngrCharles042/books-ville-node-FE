import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import axios from "../../../api/axios.jsx";
import { UserDashboardHeader } from "./UserDashboardHeader.jsx";
import { HeaderSearch } from "./HeaderSearch.jsx";
import { MyBooks } from "./MyBooks.jsx";
import { Subscriptions } from "./Subscriptions.jsx";
import { PurchasedBooks } from "./PurchasedBooks.jsx";
import { SavedBooks } from "./SavedBooks.jsx";
import { AccountSetting } from "./AccountSetting.jsx";
import { Checkout } from "./Checkout.jsx";
import { UserCategoryPage } from "../userCategory/UserCategoryPage.jsx";
import { BookDetails } from "../BookDetails.jsx";

const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("userData"));
  } catch {
    return null;
  }
};

export const UserDashboardPage = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const [generalSearch, setGeneralSearch] = useState(false);
  const [search, setSearch] = useState("");
  const [bestSelling, setBestSelling] = useState([]);
  const [user, setUser] = useState(null);
  const [dependency, setDependency] = useState(false);

  const storedUser = readStoredUser();

  useEffect(() => {
    if (!storedUser?.accessToken) return;
    let cancelled = false;
    axios
      .get("/user", {
        headers: { Authorization: `Bearer ${storedUser.accessToken}` },
      })
      .then((res) => {
        if (!cancelled) setUser(res.data.responseData);
      })
      .catch(() => {
        /* ignore — fall back to localStorage */
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dependency]);

  useEffect(() => {
    let cancelled = false;
    axios
      .get("/transaction/best-seller")
      .then((res) => {
        if (!cancelled) setBestSelling((res.data?.responseData ?? []).slice(0, 4));
      })
      .catch(() => {
        if (!cancelled) setBestSelling([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!storedUser?.accessToken) {
    return <Navigate to="/login" replace />;
  }

  const refreshUser = () => setDependency((d) => !d);

  const statusProps = {
    handleStatus,
    setStatusTitle,
    setStatusMessage,
    setStatusColor,
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <UserDashboardHeader
          {...statusProps}
          userData={user ?? storedUser}
          setGeneralSearch={setGeneralSearch}
          setQuery={setSearch}
        />
      </div>

      <main className="flex-1 w-full">
        {generalSearch ? (
          <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-6">
            <HeaderSearch search={search} {...statusProps} />
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<MyBooks {...statusProps} recommended={bestSelling} />} />
            <Route path="/categories" element={<UserCategoryPage {...statusProps} />} />
            <Route path="/subscription" element={<Subscriptions {...statusProps} />} />
            <Route path="/purchased-books" element={<PurchasedBooks {...statusProps} />} />
            <Route path="/saved-books" element={<SavedBooks {...statusProps} />} />
            <Route
              path="/profile"
              element={
                <AccountSetting
                  {...statusProps}
                  userData={user ?? storedUser}
                  setDep={refreshUser}
                  user="user"
                />
              }
            />
            <Route path="/book-details/:id" element={<BookDetails {...statusProps} />} />
            <Route
              path="/cart"
              element={<Checkout {...statusProps} recommended={bestSelling} />}
            />
          </Routes>
        )}
      </main>
    </div>
  );
};
