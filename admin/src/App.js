import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import AdminHeader from "./Components/AdminHeader";
import AdminFooter from "./Components/AdminFooter";

import AdminLogin from "./Pages/AdminLogin";
import Dashboard from "./Pages/Dashboard";
import ManageOrders from "./Pages/ManageOrders";
import ManageUsers from "./Pages/ManageUsers";

function Layout() {

  const location = useLocation();
  const admin = sessionStorage.getItem("admin");

  // Show header/footer only if:
  // 1️⃣ Not on login page
  // 2️⃣ And admin is logged in
  const showLayout = location.pathname !== "/login" && admin;

  return (
    <>
      {showLayout && <AdminHeader />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<ManageOrders />} />
        <Route path="/users" element={<ManageUsers />} />
      </Routes>

      {showLayout && <AdminFooter />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;