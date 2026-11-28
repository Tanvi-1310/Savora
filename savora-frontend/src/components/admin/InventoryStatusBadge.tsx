import {
  deriveInventoryStatus,
  type InventoryStatus,
} from "../../types/inventory";

interface InventoryStatusBadgeProps {
  quantity: number;
  minThreshold: number;
}

const badgeStyles: Record<InventoryStatus, string> = {
  "In Stock": "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55",
  Low: "bg-[#D99A32]/15 text-[#241811] border-[#D99A32]/45",
  Critical: "bg-[#241811] text-[#D99A32] border-[#241811]",
  "Out of Stock": "bg-red-50 text-red-800 border-red-200",
};

const dotStyles: Record<InventoryStatus, string> = {
  "In Stock": "bg-[#6F7356]",
  Low: "bg-[#D99A32]",
  Critical: "bg-[#D99A32]",
  "Out of Stock": "bg-red-700",
};

function InventoryStatusBadge({
  quantity,
  minThreshold,
}: InventoryStatusBadgeProps) {
  const status = deriveInventoryStatus(quantity, minThreshold);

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

export default InventoryStatusBadge;
