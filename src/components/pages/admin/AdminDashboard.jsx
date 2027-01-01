import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import axios from "../../../api/axios.jsx";
import { AdminSideBar } from "./AdminSideBar.jsx";
import { AdminHeader } from "./AdminHeader.jsx";
import { AddNewBook } from "./AddNewBook.jsx";
import { ViewBooks } from "./ViewBooks.jsx";
import { AccountSetting } from "../userDashboard/AccountSetting.jsx";
import { HeaderSearch } from "../userDashboard/HeaderSearch.jsx";

export const AdminDashboard = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const storedUser = JSON.parse(localStorage.getItem("userData") || "null");
  const [user, setUser] = useState(storedUser);
  const [dependency, setDependency] = useState(false);
  const [generalSearch, setGeneralSearch] = useState(false);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [dependency, storedUser?.accessToken]);

  if (!storedUser?.accessToken) return <Navigate to="/login" replace />;

  const role = user?.role ?? storedUser?.role;
  if (role && role !== "ADMIN") return <Navigate to="/user-dashboard" replace />;

  const refreshUser = () => setDependency((v) => !v);

  const statusProps = {
    handleStatus,
    setStatusTitle,
    setStatusMessage,
    setStatusColor,
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="hidden lg:block flex-shrink-0 h-screen sticky top-0">
        <AdminSideBar />
      </div>

      {sidebarOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/40 z-40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed top-0 left-0 bottom-0 z-50 shadow-xl">
            <AdminSideBar onNavigate={() => setSidebarOpen(false)} />
          </div>
        </>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          setGeneralSearch={setGeneralSearch}
          setQuery={setSearch}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 w-full">
          {generalSearch ? (
            <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-6">
              <HeaderSearch search={search} {...statusProps} />
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<AddNewBook {...statusProps} />} />
              <Route path="/view-books" element={<ViewBooks {...statusProps} />} />
              <Route
                path="/profile"
                element={
                  <AccountSetting
                    {...statusProps}
                    userData={user ?? storedUser}
                    setDep={refreshUser}
                    user="admin"
                  />
                }
              />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
};
