import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardCheck,
  CreditCard,
  Info,
  Mail,
  MessageSquare,
  Phone,
  User,
  Utensils,
} from "lucide-react";

import { useAuth } from "../../context/authContextObject";
import {
  formatCustomerOrderDateTime,
  type CustomerOrder,
} from "../../types/customerOrder";

interface CheckoutConfirmationProps {
  order: CustomerOrder;
}

function CheckoutConfirmation({ order }: CheckoutConfirmationProps) {
  const { isAuthenticated, user } = useAuth();
  const isSignedInCustomer = isAuthenticated && user?.role === "customer";

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-3xl bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#A3937D]/35 shadow-xl p-6 sm:p-10 space-y-6">
        {/* Header */}
        <div className="text-center pb-6 border-b border-[#A3937D]/20">
          <div className="w-16 h-16 rounded-full bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto shadow-md">
            <ClipboardCheck size={30} />
          </div>

          <span className="inline-block mt-4 px-3.5 py-1 rounded-full bg-[#D99A32]/15 border border-[#D99A32]/40 text-[#241811] text-[11px] uppercase tracking-[0.18em] font-semibold">
            Session Demo Order Recorded
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241811] mt-3">
            Order Confirmation
          </h2>

          <p className="text-sm text-[#241811]/70 mt-2">
            Recorded on {formatCustomerOrderDateTime(order.createdAt)}
          </p>

          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-3">
            <span className="px-4 py-1.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-sm font-bold tracking-wide tabular-nums">
              {order.orderNumber}
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D99A32]/15 border border-[#D99A32]/45 text-[#241811] text-xs font-semibold">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#D99A32]"
                aria-hidden="true"
              />
              <span>Status: {order.status}</span>
            </span>
          </div>
        </div>

        {/* Order Meta & Customer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 px-4 py-3 flex items-center gap-3">
            <Utensils size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Service Type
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
                Payment Method (Demo Only)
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

        {/* Itemized Dishes */}
        <div className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Ordered Items
          </p>

          <div className="rounded-2xl bg-white border border-[#A3937D]/25 divide-y divide-[#A3937D]/15">
            {order.items.map((item) => (
              <div
                key={`${order.id}-${item.dishId}`}
                className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[#241811] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#A3937D] tabular-nums mt-0.5">
                    {item.quantity} × ₹{item.unitPrice.toLocaleString("en-IN")}
                  </p>
                </div>

                <span className="font-semibold text-[#241811] tabular-nums shrink-0">
                  ₹{item.lineTotal.toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          {/* Totals Breakdown */}
          <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 px-4 py-3.5 space-y-2 text-sm">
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

            <div className="flex items-center justify-between pt-2.5 border-t border-[#A3937D]/25 font-bold text-base text-[#241811]">
              <span>Estimated Total</span>
              <span className="font-serif text-2xl text-[#241811] tabular-nums">
                ₹{order.total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Kitchen Instructions */}
        {order.kitchenInstructions && (
          <div className="rounded-2xl bg-[#F5F0E5]/80 border border-[#A3937D]/25 p-4 flex items-start gap-3 text-xs">
            <MessageSquare
              size={16}
              className="text-[#D99A32] shrink-0 mt-0.5"
            />
            <div>
              <p className="uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Kitchen Instructions
              </p>
              <p className="text-[#241811]/85 mt-1 leading-relaxed">
                {order.kitchenInstructions}
              </p>
            </div>
          </div>
        )}

        {/* Session Demo Disclaimer */}
        <div className="rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
          <Info size={18} className="text-[#D99A32] shrink-0 mt-0.5" />
          <div>
            <p className="uppercase tracking-[0.14em] font-semibold text-[#D99A32]">
              Demo Only — No Real Payment Processed
            </p>
            <p className="text-[#F5F0E5]/85 mt-1">
              This is a session-only demo order stored in browser memory. It has
              not been transmitted to a live restaurant backend or payment
              gateway.
            </p>
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          {isSignedInCustomer ? (
            <Link
              to="/orders"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm"
            >
              <span>View My Orders</span>
              <ArrowRight size={15} />
            </Link>
          ) : (
            <Link
              to="/login"
              state={{ from: "/orders" }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm"
            >
              <span>Sign In to View My Orders</span>
              <ArrowRight size={15} />
            </Link>
          )}

          <Link
            to="/menu"
            className="flex-1 inline-flex items-center justify-center rounded-full border border-[#241811]/30 hover:border-[#241811] hover:bg-[#F5F0E5] text-[#241811] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            Order More
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CheckoutConfirmation;
