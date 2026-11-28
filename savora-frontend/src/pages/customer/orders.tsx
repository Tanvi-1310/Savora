import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  Eye,
  Info,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  ShoppingBag,
  Store,
  User,
  Utensils,
  X,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import { useCart } from "../../context/cartContextObject";
import { useCustomerOrders } from "../../context/customerOrderContextObject";
import { menuItems } from "../../data/menu";
import {
  formatCustomerOrderDateTime,
  type CustomerOrder,
} from "../../types/customerOrder";
import type { OrderStatus } from "../../types/order";

type OrderFilterTab = "All" | "Active" | "Completed" | "Cancelled";

interface ReorderBanner {
  type: "success" | "warning";
  orderNumber: string;
  addedUnits: number;
  skippedDishes: string[];
}

const FILTER_TABS: OrderFilterTab[] = [
  "All",
  "Active",
  "Completed",
  "Cancelled",
];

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

const menuDishLookup = new Map(menuItems.map((dish) => [dish.id, dish]));

function matchesOrderTab(status: OrderStatus, tab: OrderFilterTab): boolean {
  switch (tab) {
    case "Active":
      return status === "Pending" || status === "Preparing" || status === "Ready";
    case "Completed":
      return status === "Served";
    case "Cancelled":
      return status === "Cancelled";
    case "All":
    default:
      return true;
  }
}

function CustomerOrderStatusPill({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${STATUS_BADGE_STYLES[status]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT_STYLES[status]}`}
        aria-hidden="true"
      />
      <span>{status}</span>
    </span>
  );
}

function CustomerOrderDetailsModal({
  order,
  onClose,
  onReorder,
}: {
  order: CustomerOrder | null;
  onClose: () => void;
  onReorder: (order: CustomerOrder) => void;
}) {
  useEffect(() => {
    if (!order) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [order, onClose]);

  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-order-details-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order details"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="pb-5 border-b border-[#A3937D]/20 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                order.isSample
                  ? "bg-[#F5F0E5] border-[#A3937D]/35 text-[#A3937D]"
                  : "bg-[#241811] border-[#241811] text-[#D99A32]"
              }`}
            >
              {order.isSample ? "Sample Demo Order" : "Current Session Order"}
            </span>

            <span className="text-xs text-[#A3937D] tabular-nums">
              {formatCustomerOrderDateTime(order.createdAt)}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2
              id="customer-order-details-title"
              className="font-serif text-3xl font-semibold text-[#241811] tabular-nums"
            >
              {order.orderNumber}
            </h2>
            <CustomerOrderStatusPill status={order.status} />
          </div>
        </div>

        {/* Service & Customer Info */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 px-4 py-3 flex items-center gap-3">
            {order.orderType === "Dine-In" ? (
              <Utensils size={16} className="text-[#D99A32] shrink-0" />
            ) : (
              <Store size={16} className="text-[#D99A32] shrink-0" />
            )}
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Order Type
              </span>
              <span className="font-semibold text-sm text-[#241811] block">
                {order.orderType}
                {order.orderType === "Dine-In" && order.tableNumber
                  ? ` · Table ${order.tableNumber}`
                  : ""}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 px-4 py-3 flex items-center gap-3">
            <CreditCard size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Payment Method (Demo)
              </span>
              <span className="font-semibold text-sm text-[#241811] truncate block">
                {order.paymentMethod}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 px-4 py-3 flex items-center gap-3">
            <User size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Customer
              </span>
              <span className="font-semibold text-[#241811] truncate block">
                {order.customerName}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 px-4 py-3 space-y-1 min-w-0">
            <p className="flex items-center gap-2 text-[#241811] truncate">
              <Mail size={13} className="text-[#D99A32] shrink-0" />
              <span className="truncate font-medium">{order.customerEmail}</span>
            </p>
            <p className="flex items-center gap-2 text-[#241811]/80 tabular-nums">
              <Phone size={13} className="text-[#D99A32] shrink-0" />
              <span>{order.customerPhone}</span>
            </p>
          </div>
        </div>

        {/* Itemized Breakdown */}
        <div className="mt-5 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Ordered Dishes
          </p>

          <div className="rounded-2xl bg-white border border-[#A3937D]/25 divide-y divide-[#A3937D]/15">
            {order.items.map((item) => {
              const menuDish = menuDishLookup.get(item.dishId);
              const isAvailable = Boolean(menuDish?.available);

              return (
                <div
                  key={`${order.id}-${item.dishId}`}
                  className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-[#241811]">
                        {item.name}
                      </p>
                      {!isAvailable && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F5F0E5] border border-[#A3937D]/35 text-[10px] font-semibold text-[#A3937D]">
                          Currently Unavailable
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#A3937D] tabular-nums mt-0.5">
                      {item.quantity} × ₹{item.unitPrice.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <span className="font-semibold text-[#241811] tabular-nums shrink-0">
                    ₹{item.lineTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div className="rounded-2xl bg-[#F5F0E5]/80 border border-[#A3937D]/25 px-4 py-3.5 space-y-2 text-sm">
            <div className="flex items-center justify-between text-[#241811]/75">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium">
                ₹{order.subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#241811]/75">
              <span>Estimated GST (5% demo estimate)</span>
              <span className="tabular-nums font-medium">
                ₹{order.gstEstimate.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#A3937D]/20 font-bold text-base text-[#241811]">
              <span>Estimated Total</span>
              <span className="font-serif text-2xl tabular-nums">
                ₹{order.total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Kitchen Instructions */}
        {order.kitchenInstructions && (
          <div className="mt-5 rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
            <MessageSquare
              size={16}
              className="text-[#D99A32] shrink-0 mt-0.5"
            />
            <div>
              <p className="uppercase tracking-[0.14em] text-[#D99A32] font-semibold">
                Kitchen Instructions
              </p>
              <p className="text-[#F5F0E5]/85 mt-1">
                {order.kitchenInstructions}
              </p>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-6 pt-5 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] text-[#A3937D]">
            Session &amp; demo order data only — not synced with a backend.
          </p>

          <div className="flex flex-col-reverse sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#A3937D]/45 text-xs uppercase tracking-[0.16em] font-semibold text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => {
                onReorder(order);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-xs uppercase tracking-[0.16em] font-semibold transition-colors shadow-sm"
            >
              <RotateCcw size={14} />
              <span>Reorder</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Orders() {
  const { orders } = useCustomerOrders();
  const { addItem } = useCart();

  const [selectedTab, setSelectedTab] = useState<OrderFilterTab>("All");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [reorderBanner, setReorderBanner] = useState<ReorderBanner | null>(
    null
  );

  // Ensure newest orders always appear first
  const sortedOrders = useMemo(() => {
    return [...orders].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [orders]);

  const tabCounts = useMemo(() => {
    const counts: Record<OrderFilterTab, number> = {
      All: sortedOrders.length,
      Active: 0,
      Completed: 0,
      Cancelled: 0,
    };

    for (const order of sortedOrders) {
      if (matchesOrderTab(order.status, "Active")) counts.Active += 1;
      else if (matchesOrderTab(order.status, "Completed")) counts.Completed += 1;
      else if (matchesOrderTab(order.status, "Cancelled")) counts.Cancelled += 1;
    }

    return counts;
  }, [sortedOrders]);

  const filteredOrders = useMemo(
    () =>
      sortedOrders.filter((order) => matchesOrderTab(order.status, selectedTab)),
    [sortedOrders, selectedTab]
  );

  const selectedOrder = useMemo(
    () => sortedOrders.find((order) => order.id === selectedOrderId) ?? null,
    [sortedOrders, selectedOrderId]
  );

  const handleReorder = (order: CustomerOrder) => {
    let addedUnits = 0;
    const skippedDishes: string[] = [];

    for (const line of order.items) {
      const canonicalDish = menuDishLookup.get(line.dishId);
      if (!canonicalDish || !canonicalDish.available) {
        skippedDishes.push(line.name);
        continue;
      }

      for (let i = 0; i < line.quantity; i += 1) {
        addItem(canonicalDish);
      }
      addedUnits += line.quantity;
    }

    setReorderBanner({
      type: addedUnits > 0 ? "success" : "warning",
      orderNumber: order.orderNumber,
      addedUnits,
      skippedDishes,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-scallop-pattern text-[#241811] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Compact Editorial Header */}
        <header className="bg-[#FAF7F0] text-[#241811] border-b border-[#A3937D]/25 py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
            <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.34em] sm:tracking-[0.4em] font-medium text-[#A3937D]">
              SAVORA / DINING HISTORY
            </p>

            <h1 className="font-serif mt-3 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight text-[#241811] leading-none">
              My Orders.
            </h1>

            <div className="mt-3.5 inline-flex items-center justify-center gap-3 sm:gap-4">
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
              <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#241811]">
                SESSION &amp; SAMPLE ORDER LOG
              </p>
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 text-sm text-[#241811]/70 max-w-xl mx-auto">
              Track demo orders placed during this session alongside sample
              historical records. All order history stays in browser memory.
            </p>
          </div>
        </header>

        <section
          aria-label="Customer order history"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-6"
        >
          {/* Reorder Notification Banner */}
          {reorderBanner && (
            <div
              role={reorderBanner.type === "warning" ? "alert" : "status"}
              className={`rounded-2xl border p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm ${
                reorderBanner.type === "success"
                  ? "bg-[#FAF7F0] border-[#A5A68C]/60 text-[#241811]"
                  : "bg-amber-50 border-[#D99A32]/50 text-[#241811]"
              }`}
            >
              <div className="flex items-start gap-3">
                {reorderBanner.type === "success" ? (
                  <CheckCircle2
                    size={18}
                    className="text-[#6F7356] shrink-0 mt-0.5"
                  />
                ) : (
                  <AlertTriangle
                    size={18}
                    className="text-[#D99A32] shrink-0 mt-0.5"
                  />
                )}

                <div className="text-xs sm:text-sm space-y-0.5">
                  {reorderBanner.addedUnits > 0 ? (
                    <p className="font-semibold">
                      Added {reorderBanner.addedUnits}{" "}
                      {reorderBanner.addedUnits === 1 ? "dish" : "dishes"} from{" "}
                      {reorderBanner.orderNumber} to your existing cart.
                    </p>
                  ) : (
                    <p className="font-semibold">
                      Could not reorder {reorderBanner.orderNumber} because its
                      dishes are currently unavailable.
                    </p>
                  )}

                  {reorderBanner.skippedDishes.length > 0 && (
                    <p className="text-xs text-[#241811]/75">
                      Skipped unavailable{" "}
                      {reorderBanner.skippedDishes.length === 1
                        ? "dish"
                        : "dishes"}
                      : {reorderBanner.skippedDishes.join(", ")}.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
                {reorderBanner.addedUnits > 0 && (
                  <Link
                    to="/cart"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>View Cart</span>
                    <ArrowRight size={13} />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => setReorderBanner(null)}
                  aria-label="Dismiss reorder notice"
                  className="p-1.5 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          )}

          {/* Filter Tabs & Menu Shortcut */}
          <div className="rounded-2xl bg-[#FAF7F0]/90 border border-[#A3937D]/25 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter orders by status group"
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = selectedTab === tab;
                const count = tabCounts[tab];

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedTab(tab)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors ${
                      isActive
                        ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
                        : "bg-[#F5F0E5]/80 text-[#241811]/80 border-[#A3937D]/30 hover:border-[#D99A32] hover:text-[#241811]"
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                        isActive
                          ? "bg-[#D99A32] text-[#241811]"
                          : "bg-[#FAF7F0] text-[#A3937D]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              to="/menu"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#241811] text-[#F5F0E5] hover:bg-[#D99A32] hover:text-[#241811] text-xs uppercase tracking-[0.15em] font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Order Again</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Orders List or Empty State */}
          {filteredOrders.length === 0 ? (
            <div className="rounded-3xl bg-[#FAF7F0]/95 border border-[#A3937D]/30 shadow-sm p-8 sm:p-12 text-center">
              <div className="w-14 h-14 rounded-full bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
                <ShoppingBag size={24} />
              </div>

              <h2 className="font-serif text-3xl font-semibold text-[#241811] mt-5">
                {sortedOrders.length === 0
                  ? "No orders recorded yet"
                  : `No ${selectedTab.toLowerCase()} orders`}
              </h2>

              <p className="text-sm text-[#241811]/70 mt-2 max-w-md mx-auto leading-relaxed">
                {sortedOrders.length === 0
                  ? "Browse our dining menu and complete a demo checkout to see your orders listed here."
                  : "Switch filter tabs or explore our menu to place a new demo order."}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {sortedOrders.length > 0 && selectedTab !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedTab("All")}
                    className="px-5 py-2.5 rounded-full border border-[#241811]/30 text-xs uppercase tracking-[0.16em] font-semibold text-[#241811] hover:border-[#241811] hover:bg-[#F5F0E5] transition-colors"
                  >
                    Show All Orders
                  </button>
                )}

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#C28624] transition-colors"
                >
                  <span>Explore Menu</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const totalUnits = order.items.reduce(
                  (sum, item) => sum + item.quantity,
                  0
                );
                const dishSummary = order.items
                  .slice(0, 3)
                  .map((item) => `${item.quantity}× ${item.name}`)
                  .join(", ");
                const remainingCount = order.items.length - 3;

                return (
                  <article
                    key={order.id}
                    className="rounded-2xl bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#A3937D]/25 shadow-sm p-5 sm:p-6 hover:border-[#D99A32]/50 transition-colors space-y-4"
                  >
                    {/* Card Top Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="font-serif text-2xl font-semibold text-[#241811] tabular-nums">
                            {order.orderNumber}
                          </h2>

                          <span
                            className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                              order.isSample
                                ? "bg-[#F5F0E5] border-[#A3937D]/35 text-[#A3937D]"
                                : "bg-[#241811] border-[#241811] text-[#D99A32]"
                            }`}
                          >
                            {order.isSample
                              ? "Sample Demo Order"
                              : "Current Session"}
                          </span>

                          <CustomerOrderStatusPill status={order.status} />
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#241811]/70">
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Clock3 size={13} className="text-[#D99A32]" />
                            <span>
                              {formatCustomerOrderDateTime(order.createdAt)}
                            </span>
                          </span>

                          <span className="inline-flex items-center gap-1.5 font-medium text-[#241811]">
                            {order.orderType === "Dine-In" ? (
                              <Utensils size={13} className="text-[#D99A32]" />
                            ) : (
                              <Store size={13} className="text-[#D99A32]" />
                            )}
                            <span>
                              {order.orderType}
                              {order.orderType === "Dine-In" &&
                              order.tableNumber
                                ? ` · Table ${order.tableNumber}`
                                : ""}
                            </span>
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <CreditCard size={13} className="text-[#A3937D]" />
                            <span>{order.paymentMethod}</span>
                          </span>
                        </div>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                          Estimated Total
                        </span>
                        <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] tabular-nums">
                          ₹{order.total.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    {/* Dish Preview & Actions */}
                    <div className="pt-3.5 border-t border-[#A3937D]/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#241811] tabular-nums">
                          {totalUnits} {totalUnits === 1 ? "item" : "items"}
                        </p>
                        <p className="text-xs sm:text-sm text-[#241811]/75 mt-0.5 truncate">
                          {dishSummary}
                          {remainingCount > 0
                            ? ` +${remainingCount} more`
                            : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#D99A32] hover:bg-[#C28624] px-4 py-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#241811] transition-colors"
                        >
                          <RotateCcw size={13} />
                          <span>Reorder</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedOrderId(order.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#A3937D]/40 bg-[#F5F0E5] hover:border-[#241811] hover:bg-white px-4 py-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#241811] transition-colors"
                        >
                          <Eye size={14} />
                          <span>Details</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Session Disclaimer Footnote */}
          <div className="rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
            <Info size={16} className="text-[#D99A32] shrink-0 mt-0.5" />
            <p className="text-[#F5F0E5]/85">
              Orders placed during this session appear at the top alongside
              sample historical records. Data is kept in browser React state
              only and resets upon page reload without backend persistence.
            </p>
          </div>
        </section>
      </main>

      {/* Accessible Order Details Modal */}
      <CustomerOrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
        onReorder={handleReorder}
      />
    </div>
  );
}

export default Orders;
