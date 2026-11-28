import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import { useAuth } from "../../context/authContextObject";
import { useCart } from "../../context/cartContextObject";
import { useCustomerOrders } from "../../context/customerOrderContextObject";
import { formatCustomerOrderDateTime } from "../../types/customerOrder";
import type { OrderStatus } from "../../types/order";

const STATUS_BADGE_STYLES: Record<OrderStatus, string> = {
  Pending: "bg-[#D99A32]/15 text-[#241811] border-[#D99A32]/45",
  Preparing: "bg-[#241811] text-[#F5F0E5] border-[#241811]",
  Ready: "bg-[#D99A32] text-[#241811] border-[#D99A32]",
  Served: "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55",
  Cancelled: "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/45 line-through",
};

const STATUS_DOT_STYLES: Record<OrderStatus, string> = {
  Pending: "bg-[#D99A32]",
  Preparing: "bg-[#D99A32]",
  Ready: "bg-[#241811]",
  Served: "bg-[#6F7356]",
  Cancelled: "bg-[#A3937D]",
};

function isActiveOrderStatus(status: OrderStatus): boolean {
  return status === "Pending" || status === "Preparing" || status === "Ready";
}

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { totalItems, subtotal } = useCart();
  const { orders } = useCustomerOrders();

  const sortedOrders = useMemo(
    () =>
      [...orders].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [orders]
  );

  const activeOrdersCount = useMemo(
    () => sortedOrders.filter((order) => isActiveOrderStatus(order.status)).length,
    [sortedOrders]
  );

  const mostRecentOrder = sortedOrders[0] ?? null;
  const recentOrders = sortedOrders.slice(0, 4);

  const displayName = user?.name?.trim() || "Guest";
  const displayEmail = user?.email?.trim() || "Signed in customer";
  const displayRole = user?.role ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)}` : "Customer";

  const handleSignOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] bg-scallop-pattern text-[#241811] font-sans">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        {/* Account Welcome / Editorial Header */}
        <section className="rounded-3xl border border-[#A3937D]/25 bg-[#F5F0E5]/95 p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-[#D99A32]/40 bg-[#D99A32]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#241811]">
                  {displayRole} Account
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5A68C]/45 bg-[#A5A68C]/20 px-3 py-1 text-xs font-medium text-[#241811]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6F7356]" />
                  Session &amp; Demo Overview
                </span>
              </div>

              <div>
                <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#241811] sm:text-4xl">
                  Welcome back, {displayName}.
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#241811]/75 sm:text-base">
                  Review your current dining bag, track active and recent orders,
                  and jump straight into Savora&apos;s menu whenever you&apos;re ready.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 rounded-2xl border border-[#A3937D]/25 bg-[#FAF7F0] p-4 sm:min-w-[260px] md:items-end">
              <div className="md:text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                  Signed In As
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#241811]">
                  {displayName}
                </p>
                <p className="text-xs text-[#241811]/70 break-all">
                  {displayEmail}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-full border border-[#241811]/20 bg-[#FAF7F0] px-4 py-2 text-xs font-semibold tracking-wide text-[#241811] transition-colors hover:border-[#241811] hover:bg-[#241811] hover:text-[#FAF7F0]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          </div>
        </section>

        {/* Overview Summary Cards */}
        <section
          aria-label="Account summary metrics"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-2xl border border-[#A3937D]/25 bg-[#FAF7F0] p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
              Total Orders
            </p>
            <p className="mt-3 font-serif text-3xl font-semibold text-[#241811]">
              {sortedOrders.length}
            </p>
            <p className="mt-1.5 text-xs text-[#241811]/70">
              Recorded in this session
            </p>
          </div>

          <div className="rounded-2xl border border-[#A3937D]/25 bg-[#FAF7F0] p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                Active Orders
              </p>
              <span className="h-2 w-2 rounded-full bg-[#D99A32]" />
            </div>
            <p className="mt-3 font-serif text-3xl font-semibold text-[#241811]">
              {activeOrdersCount}
            </p>
            <p className="mt-1.5 text-xs text-[#241811]/70">
              Pending, preparing, or ready
            </p>
          </div>

          <div className="rounded-2xl border border-[#A3937D]/25 bg-[#FAF7F0] p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
              Cart Items
            </p>
            <p className="mt-3 font-serif text-3xl font-semibold text-[#241811]">
              {totalItems}
            </p>
            <p className="mt-1.5 text-xs text-[#241811]/70">
              {totalItems > 0
                ? `Subtotal ₹${subtotal.toLocaleString("en-IN")}`
                : "Your bag is currently empty"}
            </p>
          </div>

          <div className="rounded-2xl border border-[#A3937D]/25 bg-[#FAF7F0] p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
              Most Recent Order
            </p>
            {mostRecentOrder ? (
              <>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <p className="font-serif text-2xl font-semibold text-[#241811]">
                    {mostRecentOrder.orderNumber}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      STATUS_BADGE_STYLES[mostRecentOrder.status]
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        STATUS_DOT_STYLES[mostRecentOrder.status]
                      }`}
                    />
                    {mostRecentOrder.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#241811]/70">
                  ₹{mostRecentOrder.total.toLocaleString("en-IN")} &middot;{" "}
                  {mostRecentOrder.orderType}
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 font-serif text-2xl font-semibold text-[#241811]">
                  None yet
                </p>
                <p className="mt-1.5 text-xs text-[#241811]/70">
                  Place an order from the menu
                </p>
              </>
            )}
          </div>
        </section>

        {/* Main Content Split: Recent Orders + Quick Actions */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Recent Orders */}
          <div className="rounded-3xl border border-[#A3937D]/25 bg-[#FAF7F0] p-6 shadow-sm lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A3937D]/20 pb-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#241811]">
                  Recent Orders
                </h2>
                <p className="mt-0.5 text-xs text-[#241811]/70">
                  Latest session and sample kitchen orders
                </p>
              </div>

              <Link
                to="/orders"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D99A32]/50 bg-[#D99A32]/15 px-4 py-1.5 text-xs font-semibold text-[#241811] transition-colors hover:bg-[#D99A32] hover:text-[#241811]"
              >
                View All Orders
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[#A3937D]/40 bg-[#F5F0E5]/70 px-6 py-10 text-center">
                <p className="font-serif text-xl font-semibold text-[#241811]">
                  No orders placed yet
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#241811]/70">
                  Explore our seasonal menu to add dishes to your cart and place
                  your first order.
                </p>
                <Link
                  to="/menu"
                  className="mt-5 inline-flex items-center rounded-full bg-[#D99A32] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#241811] transition-colors hover:bg-[#c88b26]"
                >
                  Browse Menu
                </Link>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-[#A3937D]/20">
                {recentOrders.map((order) => {
                  const totalQuantity = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  );

                  return (
                    <div
                      key={order.id}
                      className="flex flex-col gap-3 py-4 first:pt-2 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-lg font-semibold text-[#241811]">
                            {order.orderNumber}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                              STATUS_BADGE_STYLES[order.status]
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                STATUS_DOT_STYLES[order.status]
                              }`}
                            />
                            {order.status}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-[#A5A68C]/40 bg-[#A5A68C]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#241811]/80">
                            {order.isSample
                              ? "Sample Demo Order"
                              : "Current Session"}
                          </span>
                        </div>

                        <p className="text-xs text-[#241811]/70">
                          {formatCustomerOrderDateTime(order.createdAt)} &middot;{" "}
                          {order.orderType}
                          {order.tableNumber
                            ? ` (Table ${order.tableNumber})`
                            : ""}{" "}
                          &middot; {totalQuantity}{" "}
                          {totalQuantity === 1 ? "item" : "items"}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="text-base font-semibold text-[#241811]">
                          ₹{order.total.toLocaleString("en-IN")}
                        </span>
                        <Link
                          to="/orders"
                          className="text-xs font-semibold text-[#241811]/80 underline decoration-[#D99A32] underline-offset-4 transition-colors hover:text-[#241811]"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <aside className="rounded-3xl border border-[#A3937D]/25 bg-[#F5F0E5]/95 p-6 shadow-sm lg:col-span-4">
            <div className="border-b border-[#A3937D]/20 pb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#241811]">
                Quick Actions
              </h2>
              <p className="mt-0.5 text-xs text-[#241811]/70">
                Jump directly to key Savora pages
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                to="/menu"
                className="group flex items-center justify-between rounded-2xl bg-[#D99A32] px-4 py-3.5 text-[#241811] shadow-sm transition-colors hover:bg-[#c88b26]"
              >
                <div>
                  <p className="text-sm font-semibold">Browse Menu</p>
                  <p className="text-xs text-[#241811]/80">
                    Explore signature dishes and add to cart
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-base font-semibold transition-transform group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </Link>

              <Link
                to="/orders"
                className="group flex items-center justify-between rounded-2xl border border-[#A3937D]/30 bg-[#FAF7F0] px-4 py-3.5 text-[#241811] transition-colors hover:border-[#D99A32]"
              >
                <div>
                  <p className="text-sm font-semibold">View My Orders</p>
                  <p className="text-xs text-[#241811]/70">
                    Check preparation status and order summaries
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-base text-[#A3937D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#241811]"
                >
                  &rarr;
                </span>
              </Link>

              <Link
                to="/cart"
                className="group flex items-center justify-between rounded-2xl border border-[#A3937D]/30 bg-[#FAF7F0] px-4 py-3.5 text-[#241811] transition-colors hover:border-[#D99A32]"
              >
                <div>
                  <p className="text-sm font-semibold">
                    View Cart{totalItems > 0 ? ` (${totalItems})` : ""}
                  </p>
                  <p className="text-xs text-[#241811]/70">
                    {totalItems > 0
                      ? `Current subtotal ₹${subtotal.toLocaleString("en-IN")}`
                      : "Review your dining selection"}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-base text-[#A3937D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#241811]"
                >
                  &rarr;
                </span>
              </Link>

              <Link
                to="/profile"
                className="group flex items-center justify-between rounded-2xl border border-[#A3937D]/30 bg-[#FAF7F0] px-4 py-3.5 text-[#241811] transition-colors hover:border-[#D99A32]"
              >
                <div>
                  <p className="text-sm font-semibold">Edit Profile</p>
                  <p className="text-xs text-[#241811]/70">
                    Manage your account preferences
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-base text-[#A3937D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#241811]"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
