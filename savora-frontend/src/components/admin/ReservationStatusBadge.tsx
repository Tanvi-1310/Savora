import type { ReservationStatus } from "../../types/reservation";

interface ReservationStatusBadgeProps {
  status: ReservationStatus;
}

const badgeStyles: Record<ReservationStatus, string> = {
  Pending: "bg-[#D99A32]/15 text-[#241811] border-[#D99A32]/45",
  Confirmed: "bg-[#241811] text-[#F5F0E5] border-[#241811]",
  Seated: "bg-[#D99A32] text-[#241811] border-[#D99A32]",
  Completed: "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55",
  Cancelled: "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/45 line-through",
  "No-Show": "bg-[#241811]/8 text-[#241811]/75 border-[#A3937D]/45",
};

const dotStyles: Record<ReservationStatus, string> = {
  Pending: "bg-[#D99A32]",
  Confirmed: "bg-[#D99A32]",
  Seated: "bg-[#241811]",
  Completed: "bg-[#A5A68C]",
  Cancelled: "bg-[#A3937D]",
  "No-Show": "bg-[#A3937D]",
};

function ReservationStatusBadge({ status }: ReservationStatusBadgeProps) {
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

export default ReservationStatusBadge;
