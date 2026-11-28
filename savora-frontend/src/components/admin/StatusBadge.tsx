interface StatusBadgeProps {
  available: boolean;
  onToggle?: () => void;
  dishName?: string;
}

function StatusBadge({ available, onToggle, dishName }: StatusBadgeProps) {
  const badgeClasses = available
    ? "bg-[#A5A68C]/20 text-[#241811] border-[#A5A68C]/45 hover:bg-[#A5A68C]/35"
    : "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/35 hover:border-[#D99A32]/60 hover:text-[#241811]";

  const dotClass = available ? "bg-[#A5A68C]" : "bg-[#A3937D]";
  const label = available ? "Available" : "Unavailable";

  if (onToggle) {
    return (
      <button
        type="button"
        onClick={onToggle}
        title={`Click to mark ${dishName ?? "dish"} as ${
          available ? "unavailable" : "available"
        }`}
        aria-label={`Toggle availability for ${dishName ?? "dish"}, currently ${label}`}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${badgeClasses}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${badgeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export default StatusBadge;
