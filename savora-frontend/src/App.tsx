import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/home";
import Menu from "./pages/customer/menu";
import Cart from "./pages/customer/cart";
import Checkout from "./pages/customer/checkout";
import Reservation from "./pages/customer/reservation";
import Login from "./pages/auth/login";
import Register from "./pages/auth/registration";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/customer/dashboard";
import Orders from "./pages/customer/orders";
import Profile from "./pages/customer/Profile";
import NotFound from "./pages/NotFound";
import {
  AdminRouteGuard,
  CustomerRouteGuard,
  GuestAuthGuard,
} from "./components/auth/CustomerRouteGuards";

import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/dashboard";
import MenuManagement from "./pages/admin/MenuManagement";
import AdminOrders from "./pages/admin/Orders";
import AdminReservations from "./pages/admin/reservations";
import AdminInventory from "./pages/admin/Inventory";
import AdminEmployees from "./pages/admin/Employees";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminSettings from "./pages/admin/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/menu" element={<Menu />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/reservation" element={<Reservation />} />

        <Route element={<GuestAuthGuard />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        <Route element={<CustomerRouteGuard />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Temporary safe fallback until dedicated kitchen pages exist */}
        <Route
          path="/kitchen/dashboard"
          element={<Navigate to="/" replace />}
        />

        <Route element={<AdminRouteGuard />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="menu" element={<MenuManagement />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="employees" element={<AdminEmployees />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
