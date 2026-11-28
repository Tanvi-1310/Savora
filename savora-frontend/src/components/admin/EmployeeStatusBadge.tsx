import type { EmployeeDutyStatus } from "../../types/employee";

interface EmployeeStatusBadgeProps {
  status: EmployeeDutyStatus;
}

const badgeStyles: Record<EmployeeDutyStatus, string> = {
  "On Duty": "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55",
  Scheduled: "bg-[#D99A32]/15 text-[#241811] border-[#D99A32]/45",
  "Off Duty": "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/45",
  "On Leave": "bg-[#241811]/8 text-[#241811]/80 border-[#A3937D]/45",
};

const dotStyles: Record<EmployeeDutyStatus, string> = {
  "On Duty": "bg-[#6F7356]",
  Scheduled: "bg-[#D99A32]",
  "Off Duty": "bg-[#A3937D]",
  "On Leave": "bg-[#241811]/65",
};

function EmployeeStatusBadge({ status }: EmployeeStatusBadgeProps) {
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

export default EmployeeStatusBadge;
