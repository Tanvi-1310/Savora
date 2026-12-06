import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../../context/authContextObject";
import { getRedirectPathForRole } from "../../types/auth";

function AuthSessionLoader() {
  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#241811] flex items-center justify-center px-6">
      <div className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/30 px-6 py-4 text-sm font-medium shadow-sm">
        Verifying your session...
      </div>
    </div>
  );
}

export function CustomerRouteGuard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <AuthSessionLoader />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  if (user.role !== "customer") {
    return <Navigate to={getRedirectPathForRole(user.role)} replace />;
  }

  return <Outlet />;
}

export function AdminRouteGuard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <AuthSessionLoader />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  if (user.role === "admin") {
    return <Outlet />;
  }

  if (user.role === "customer") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Navigate to="/" replace />;
}

export function GuestAuthGuard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <AuthSessionLoader />;
  }

  if (isAuthenticated && user) {
    const state = location.state as { from?: string } | null;
    const targetFrom = state?.from;
    const isCustomerTarget =
      user.role === "customer" &&
      typeof targetFrom === "string" &&
      ["/dashboard", "/orders", "/profile"].includes(targetFrom);

    return (
      <Navigate
        to={isCustomerTarget ? targetFrom : getRedirectPathForRole(user.role)}
        replace
      />
    );
  }

  return <Outlet />;
}
