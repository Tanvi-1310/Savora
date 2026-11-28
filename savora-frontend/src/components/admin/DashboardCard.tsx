import type { ReactNode } from "react";

export type CardAccent = "saffron" | "espresso" | "sage" | "taupe";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  subtitle?: string;
  accent?: CardAccent;
}

const accentStyles: Record<CardAccent, string> = {
  saffron: "bg-[#D99A32]/15 text-[#D99A32] border-[#D99A32]/30",
  espresso: "bg-[#241811] text-[#F5F0E5] border-[#241811]",
  sage: "bg-[#A5A68C]/20 text-[#241811] border-[#A5A68C]/40",
  taupe: "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/35",
};

function DashboardCard({
  title,
  value,
  icon,
  subtitle,
  accent = "saffron",
}: DashboardCardProps) {
  return (
    <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-5 flex items-start justify-between gap-4 hover:border-[#D99A32]/50 transition-colors min-w-0">
      <div className="min-w-0">
        <p className="font-sans text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D] truncate">
          {title}
        </p>

        <p className="font-sans text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#241811] tabular-nums mt-2 leading-none">
          {value}
        </p>

        {subtitle && (
          <p className="font-sans text-xs text-[#241811]/65 mt-2 truncate">
            {subtitle}
          </p>
        )}
      </div>

      <div
        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${accentStyles[accent]}`}
        aria-hidden="true"
      >
        {icon}
      </div>
    </div>
  );
}

export default DashboardCard;
