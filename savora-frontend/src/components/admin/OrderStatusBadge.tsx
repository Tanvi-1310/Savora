import type { OrderStatus } from "../../types/order";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const badgeStyles: Record<OrderStatus, string> = {
  Pending: "bg-[#D99A32]/15 text-[#241811] border-[#D99A32]/45",
  Preparing: "bg-[#241811] text-[#F5F0E5] border-[#241811]",
  Ready: "bg-[#D99A32] text-[#241811] border-[#D99A32]",
  Served: "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/50",
  Cancelled: "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/40 line-through",
};

const dotStyles: Record<OrderStatus, string> = {
  Pending: "bg-[#D99A32]",
  Preparing: "bg-[#D99A32]",
  Ready: "bg-[#241811]",
  Served: "bg-[#A5A68C]",
  Cancelled: "bg-[#A3937D]",
};

function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${badgeStyles[status]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${dotStyles[status]}`}
        aria-hidden="true"
      />
      <span>{status}</span>
    </span>
  );
}

export default OrderStatusBadge;
