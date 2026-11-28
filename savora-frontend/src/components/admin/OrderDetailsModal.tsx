import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Clock3,
  MessageSquare,
  User,
  Utensils,
  X,
} from "lucide-react";

import OrderStatusBadge from "./OrderStatusBadge";
import {
  canTransitionOrderStatus,
  NEXT_ORDER_STATUS,
  NEXT_STATUS_ACTION_LABEL,
  type Order,
  type OrderStatus,
} from "../../types/order";

interface OrderDetailsModalProps {
  order: Order | null;
  onClose: () => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

interface OrderDetailsModalContentProps {
  order: Order;
  onClose: () => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

function OrderDetailsModalContent({
  order,
  onClose,
  onUpdateStatus,
}: OrderDetailsModalContentProps) {
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const nextStatus = NEXT_ORDER_STATUS[order.status];
  const nextLabel = NEXT_STATUS_ACTION_LABEL[order.status];
  const canCancel = canTransitionOrderStatus(order.status, "Cancelled");
  const subtotal = order.items.reduce((sum, item) => sum + item.lineTotal, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-details-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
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
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="order-details-title"
              className="font-serif text-3xl font-semibold text-[#241811] tabular-nums"
            >
              Order {order.id}
            </h2>
            <OrderStatusBadge status={order.status} />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-2.5 flex items-center gap-2.5">
              <User size={15} className="text-[#D99A32] shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                  Customer
                </span>
                <span className="font-semibold text-[#241811] truncate block">
                  {order.customer}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-2.5 flex items-center gap-2.5">
              <Utensils size={15} className="text-[#D99A32] shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                  Table
                </span>
                <span className="font-semibold text-[#241811] tabular-nums">
                  {order.table}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-2.5 flex items-center gap-2.5">
              <Clock3 size={15} className="text-[#D99A32] shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                  Order Time
                </span>
                <span className="font-semibold text-[#241811] tabular-nums">
                  {order.orderTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Itemized Dishes */}
        <div className="mt-6">
          <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#A3937D] mb-3">
            Ordered Dishes
          </h3>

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

          {/* Totals */}
          <div className="mt-4 rounded-2xl bg-[#F5F0E5]/80 border border-[#A3937D]/25 px-4 py-3.5 space-y-2 text-sm">
            <div className="flex items-center justify-between text-[#241811]/75">
              <span>Subtotal</span>
              <span className="tabular-nums">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#A3937D]/20 font-bold text-base text-[#241811]">
              <span>Order Total</span>
              <span className="tabular-nums">
                ₹{order.amount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Special Instructions */}
        {order.specialNotes && (
          <div className="mt-5 rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
            <MessageSquare
              size={16}
              className="text-[#D99A32] shrink-0 mt-0.5"
            />
            <div>
              <p className="uppercase tracking-[0.14em] text-[#D99A32] font-semibold">
                Special Instructions
              </p>
              <p className="text-[#F5F0E5]/85 mt-1">{order.specialNotes}</p>
            </div>
          </div>
        )}

        {/* Cancellation Guard Confirmation */}
        {confirmCancel && canCancel && (
          <div className="mt-5 rounded-2xl bg-red-50 border border-red-200 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle
                size={18}
                className="text-red-700 shrink-0 mt-0.5"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-red-900">
                  Confirm cancellation for Order {order.id}?
                </p>
                <p className="text-xs text-red-800/80 mt-1">
                  Cancelled orders cannot be resumed or advanced further.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateStatus(order.id, "Cancelled");
                      setConfirmCancel(false);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-red-700 text-white text-xs font-semibold hover:bg-red-800 transition-colors"
                  >
                    Confirm Cancellation
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(false)}
                    className="px-3.5 py-1.5 rounded-xl border border-red-300 bg-white text-red-900 text-xs font-semibold hover:bg-red-100 transition-colors"
                  >
                    Keep Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal Actions */}
        <div className="mt-6 pt-5 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <div>
            {canCancel && !confirmCancel && (
              <button
                type="button"
                onClick={() => setConfirmCancel(true)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition-colors"
              >
                Cancel Order
              </button>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Close
            </button>

            {nextStatus && nextLabel && (
              <button
                type="button"
                onClick={() => onUpdateStatus(order.id, nextStatus)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-sm font-semibold transition-colors shadow-sm"
              >
                <span>{nextLabel}</span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderDetailsModal({
  order,
  onClose,
  onUpdateStatus,
}: OrderDetailsModalProps) {
  if (!order) return null;

  return (
    <OrderDetailsModalContent
      key={`${order.id}-${order.status}`}
      order={order}
      onClose={onClose}
      onUpdateStatus={onUpdateStatus}
    />
  );
}

export default OrderDetailsModal;
