import { SearchX, ShoppingBag } from "lucide-react";

import type { Order, OrderStatus } from "../../types/order";
import OrderRow from "./OrderRow";

interface OrdersTableProps {
  orders: Order[];
  onViewDetails: (order: Order) => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

function OrdersTable({
  orders,
  onViewDetails,
  onUpdateStatus,
  hasActiveFilters,
  onResetFilters,
}: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-10 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
          {hasActiveFilters ? (
            <SearchX size={22} />
          ) : (
            <ShoppingBag size={22} />
          )}
        </div>

        <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-4">
          {hasActiveFilters ? "No matching orders found" : "No orders in queue"}
        </h3>

        <p className="text-sm text-[#241811]/70 mt-1.5 max-w-md mx-auto">
          {hasActiveFilters
            ? "Try adjusting the selected status tab, search query, or sort filter."
            : "Incoming dine-in and table orders will appear here."}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center px-5 py-2.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#F5F0E5] border-b border-[#A3937D]/25">
            <tr>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Order
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Customer
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Table
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Items
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Amount
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Status
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onViewDetails={onViewDetails}
                onUpdateStatus={onUpdateStatus}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrdersTable;
