import { ArrowRight, Eye } from "lucide-react";

import OrderStatusBadge from "./OrderStatusBadge";
import {
  NEXT_ORDER_STATUS,
  NEXT_STATUS_ACTION_LABEL,
  type Order,
  type OrderStatus,
} from "../../types/order";

interface OrderRowProps {
  order: Order;
  onViewDetails: (order: Order) => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

function summarizeItems(order: Order): {
  totalQty: number;
  summaryText: string;
} {
  const totalQty = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const firstTwo = order.items
    .slice(0, 2)
    .map((item) =>
      item.quantity > 1 ? `${item.quantity}× ${item.name}` : item.name
    )
    .join(", ");
  const remainingCount = order.items.length - 2;
  const summaryText =
    remainingCount > 0 ? `${firstTwo} +${remainingCount} more` : firstTwo;

  return { totalQty, summaryText };
}

function OrderRow({
  order,
  onViewDetails,
  onUpdateStatus,
}: OrderRowProps) {
  const nextStatus = NEXT_ORDER_STATUS[order.status];
  const nextLabel = NEXT_STATUS_ACTION_LABEL[order.status];
  const { totalQty, summaryText } = summarizeItems(order);

  return (
    <tr className="border-b border-[#A3937D]/15 last:border-none hover:bg-[#F5F0E5]/55 transition-colors">
      <td className="px-5 py-4 whitespace-nowrap">
        <p className="font-semibold text-sm text-[#241811] tabular-nums">
          {order.id}
        </p>
        <p className="text-xs text-[#A3937D] mt-0.5 tabular-nums">
          {order.orderTime}
        </p>
      </td>

      <td className="px-5 py-4 whitespace-nowrap">
        <p className="text-sm font-medium text-[#241811]">{order.customer}</p>
      </td>

      <td className="px-5 py-4 whitespace-nowrap">
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/25 text-xs font-semibold text-[#241811] tabular-nums">
          {order.table}
        </span>
      </td>

      <td className="px-5 py-4">
        <div className="min-w-[180px] max-w-[260px]">
          <p className="text-xs font-semibold text-[#241811] tabular-nums">
            {totalQty} {totalQty === 1 ? "item" : "items"}
          </p>
          <p className="text-xs text-[#241811]/65 truncate mt-0.5">
            {summaryText}
          </p>
        </div>
      </td>

      <td className="px-5 py-4 whitespace-nowrap font-semibold text-sm text-[#241811] tabular-nums">
        ₹{order.amount.toLocaleString("en-IN")}
      </td>

      <td className="px-5 py-4 whitespace-nowrap">
        <OrderStatusBadge status={order.status} />
      </td>

      <td className="px-5 py-4 whitespace-nowrap text-right">
        <div className="inline-flex items-center justify-end gap-2">
          {nextStatus && nextLabel && (
            <button
              type="button"
              onClick={() => onUpdateStatus(order.id, nextStatus)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
            >
              <span>{nextLabel}</span>
              <ArrowRight size={13} />
            </button>
          )}

          <button
            type="button"
            onClick={() => onViewDetails(order)}
            aria-label={`View details for order ${order.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] hover:border-[#D99A32] hover:bg-white px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
          >
            <Eye size={14} />
            <span>Details</span>
          </button>
        </div>
      </td>
    </tr>
  );
}

export default OrderRow;
