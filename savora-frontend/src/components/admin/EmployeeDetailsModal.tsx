import { useEffect, useState } from "react";
import {
  Briefcase,
  Calendar,
  Clock3,
  FileText,
  Mail,
  Phone,
  Save,
  ShieldAlert,
  UserCheck,
  X,
} from "lucide-react";

import EmployeeStatusBadge from "./EmployeeStatusBadge";
import {
  EMPLOYEE_SHIFTS,
  EMPLOYEE_STATUS_LIST,
  formatJoinDate,
  SHIFT_WINDOW_LABEL,
  type Employee,
  type EmployeeDutyStatus,
  type EmployeeShift,
} from "../../types/employee";

interface EmployeeDetailsModalProps {
  employee: Employee | null;
  onClose: () => void;
  onChangeShift: (employeeId: number, nextShift: EmployeeShift) => void;
  onChangeStatus: (
    employeeId: number,
    nextStatus: EmployeeDutyStatus
  ) => void;
  onUpdateNotes: (employeeId: number, notes: string) => void;
}

function EmployeeDetailsContent({
  employee,
  onClose,
  onChangeShift,
  onChangeStatus,
  onUpdateNotes,
}: {
  employee: Employee;
  onClose: () => void;
  onChangeShift: (employeeId: number, nextShift: EmployeeShift) => void;
  onChangeStatus: (
    employeeId: number,
    nextStatus: EmployeeDutyStatus
  ) => void;
  onUpdateNotes: (employeeId: number, notes: string) => void;
}) {
  const [notesDraft, setNotesDraft] = useState(employee.notes ?? "");
  const [notesSavedNotice, setNotesSavedNotice] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const notesChanged = notesDraft.trim() !== (employee.notes ?? "").trim();

  const handleSaveNotes = () => {
    onUpdateNotes(employee.id, notesDraft.trim());
    setNotesSavedNotice(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="employee-details-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close employee details"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="pb-5 border-b border-[#A3937D]/20 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/30 text-[11px] font-semibold text-[#241811] tabular-nums">
              {employee.staffCode}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
              Fictional Staff Roster · Session Demo
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2
              id="employee-details-title"
              className="font-serif text-3xl font-semibold text-[#241811]"
            >
              {employee.fullName}
            </h2>
            <EmployeeStatusBadge status={employee.status} />
          </div>

          <p className="text-sm text-[#241811]/75 mt-1">
            {employee.roleTitle} · {employee.department}
          </p>
        </div>

        {/* Contact, Employment Type & Join Date Grid */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Phone size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Phone
              </span>
              <span className="font-semibold text-[#241811] tabular-nums block truncate">
                {employee.phone}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Mail size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Email
              </span>
              <span className="font-semibold text-[#241811] block truncate">
                {employee.email}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Briefcase size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Employment Type
              </span>
              <span className="font-semibold text-[#241811] block">
                {employee.employmentType}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Calendar size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Join Date
              </span>
              <span className="font-semibold text-[#241811] tabular-nums block">
                {formatJoinDate(employee.joinDate)}
              </span>
            </div>
          </div>
        </div>

        {/* Emergency Contact Banner */}
        <div className="mt-4 rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
          <ShieldAlert
            size={16}
            className="text-[#D99A32] shrink-0 mt-0.5"
          />
          <div>
            <p className="uppercase tracking-[0.14em] text-[#D99A32] font-semibold">
              Emergency Contact
            </p>
            <p className="text-[#F5F0E5]/90 mt-1 tabular-nums">
              {employee.emergencyContact}
            </p>
          </div>
        </div>

        {/* Manager Shift & Duty Status Controls */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-[#A3937D]/25 p-4">
            <label
              htmlFor="details-employee-shift"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]"
            >
              <Clock3 size={14} className="text-[#D99A32]" />
              <span>Current Shift</span>
            </label>

            <select
              id="details-employee-shift"
              value={employee.shift}
              onChange={(e) =>
                onChangeShift(employee.id, e.target.value as EmployeeShift)
              }
              className="mt-2.5 w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm font-semibold text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
            >
              {EMPLOYEE_SHIFTS.map((shiftOpt) => (
                <option key={shiftOpt} value={shiftOpt}>
                  {shiftOpt} ({SHIFT_WINDOW_LABEL[shiftOpt]})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl bg-white border border-[#A3937D]/25 p-4">
            <label
              htmlFor="details-employee-status"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]"
            >
              <UserCheck size={14} className="text-[#D99A32]" />
              <span>Duty Status</span>
            </label>

            <select
              id="details-employee-status"
              value={employee.status}
              onChange={(e) =>
                onChangeStatus(
                  employee.id,
                  e.target.value as EmployeeDutyStatus
                )
              }
              className="mt-2.5 w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm font-semibold text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
            >
              {EMPLOYEE_STATUS_LIST.map((statusOpt) => (
                <option key={statusOpt} value={statusOpt}>
                  {statusOpt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Internal Manager Notes */}
        <div className="mt-5 rounded-2xl bg-white border border-[#A3937D]/25 p-4">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="employee-manager-notes"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]"
            >
              <FileText size={14} className="text-[#D99A32]" />
              <span>Internal Manager Notes</span>
            </label>

            {notesSavedNotice && !notesChanged && (
              <span className="text-[11px] font-semibold text-[#6F7356]">
                Saved to session
              </span>
            )}
          </div>

          <textarea
            id="employee-manager-notes"
            rows={2}
            value={notesDraft}
            onChange={(e) => {
              setNotesDraft(e.target.value);
              setNotesSavedNotice(false);
            }}
            placeholder="Add shift handoff notes, station coverage, or manager remarks..."
            className="mt-2.5 w-full rounded-xl bg-[#F5F0E5]/70 border border-[#A3937D]/30 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 resize-none"
          />

          {notesChanged && (
            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={handleSaveNotes}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
              >
                <Save size={13} />
                <span>Save Notes</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-5 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] text-[#A3937D]">
            Session-only roster updates; attendance and payroll are not synced.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-sm font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function EmployeeDetailsModal({
  employee,
  onClose,
  onChangeShift,
  onChangeStatus,
  onUpdateNotes,
}: EmployeeDetailsModalProps) {
  if (!employee) return null;

  return (
    <EmployeeDetailsContent
      key={`${employee.id}-${employee.shift}-${employee.status}`}
      employee={employee}
      onClose={onClose}
      onChangeShift={onChangeShift}
      onChangeStatus={onChangeStatus}
      onUpdateNotes={onUpdateNotes}
    />
  );
}

export default EmployeeDetailsModal;
