import {
  Clock3,
  Eye,
  FileText,
  Mail,
  Pencil,
  Phone,
  SearchX,
  Trash2,
  Users,
} from "lucide-react";

import EmployeeStatusBadge from "./EmployeeStatusBadge";
import { SHIFT_WINDOW_LABEL, type Employee } from "../../types/employee";

interface EmployeesTableProps {
  employees: Employee[];
  onViewDetails: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onAddEmployee: () => void;
}

function EmployeesTable({
  employees,
  onViewDetails,
  onEdit,
  onDelete,
  hasActiveFilters,
  onResetFilters,
  onAddEmployee,
}: EmployeesTableProps) {
  if (employees.length === 0) {
    return (
      <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-10 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
          {hasActiveFilters ? <SearchX size={22} /> : <Users size={22} />}
        </div>

        <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-4">
          {hasActiveFilters
            ? "No matching team members found"
            : "No team members in roster"}
        </h3>

        <p className="text-sm text-[#241811]/70 mt-1.5 max-w-md mx-auto">
          {hasActiveFilters
            ? "Try adjusting the status tab, department, shift filter, or search query."
            : "Add your first restaurant staff member to organize roles and shifts."}
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
            >
              Reset Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={onAddEmployee}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#D99A32] text-[#241811] text-xs font-semibold hover:bg-[#C28624] transition-colors"
            >
              Add Employee
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5F0E5] border-b border-[#A3937D]/25">
              <tr>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Staff Member / ID
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Role &amp; Department
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Shift
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Contact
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
              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-[#A3937D]/15 last:border-none hover:bg-[#F5F0E5]/55 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#241811]">
                        {employee.fullName}
                      </span>
                      {employee.notes && (
                        <span
                          title={employee.notes}
                          aria-label="Includes manager notes"
                          className="text-[#D99A32]"
                        >
                          <FileText size={13} />
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-[#A3937D]">
                      <span className="px-2 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/25 text-[11px] font-semibold text-[#241811]/80 tabular-nums">
                        {employee.staffCode}
                      </span>
                      <span>{employee.employmentType}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-[#241811]">
                      {employee.roleTitle}
                    </p>
                    <span className="inline-flex items-center mt-1 px-2.5 py-0.5 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/25 text-[11px] font-medium text-[#241811]/80">
                      {employee.department}
                    </span>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <p className="text-sm font-semibold text-[#241811]">
                      {employee.shift}
                    </p>
                    <p className="text-[11px] text-[#A3937D] mt-0.5 tabular-nums">
                      {SHIFT_WINDOW_LABEL[employee.shift]}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-medium text-[#241811] tabular-nums whitespace-nowrap">
                      {employee.phone}
                    </p>
                    <p className="text-xs text-[#A3937D] mt-0.5 truncate max-w-[200px]">
                      {employee.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <EmployeeStatusBadge status={employee.status} />
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onViewDetails(employee)}
                        aria-label={`View details for ${employee.fullName}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                      >
                        <Eye size={13} />
                        <span>Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(employee)}
                        aria-label={`Edit ${employee.fullName}`}
                        title={`Edit ${employee.fullName}`}
                        className="p-2 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors"
                      >
                        <Pencil size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(employee)}
                        aria-label={`Delete ${employee.fullName}`}
                        title={`Delete ${employee.fullName}`}
                        className="p-2 rounded-xl border border-red-200 bg-white text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
        {employees.map((employee) => (
          <article
            key={employee.id}
            className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-3.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-[#241811] truncate">
                    {employee.fullName}
                  </h3>
                  <span className="px-2 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/25 text-[11px] font-semibold text-[#241811]/80 tabular-nums">
                    {employee.staffCode}
                  </span>
                </div>
                <p className="text-xs text-[#241811]/75 mt-0.5">
                  {employee.roleTitle} · {employee.department}
                </p>
              </div>

              <EmployeeStatusBadge status={employee.status} />
            </div>

            <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#F5F0E5]/75 border border-[#A3937D]/20 p-3 text-xs">
              <div className="flex items-start gap-2 min-w-0">
                <Clock3 size={14} className="text-[#D99A32] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                    Shift &amp; Type
                  </p>
                  <p className="font-semibold text-[#241811] truncate">
                    {employee.shift}
                  </p>
                  <p className="text-[11px] text-[#A3937D] truncate">
                    {employee.employmentType}
                  </p>
                </div>
              </div>

              <div className="space-y-1 min-w-0">
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                  Contact
                </p>
                <p className="font-medium text-[#241811] truncate tabular-nums flex items-center gap-1">
                  <Phone size={11} className="text-[#D99A32] shrink-0" />
                  <span className="truncate">{employee.phone}</span>
                </p>
                <p className="text-[11px] text-[#A3937D] truncate flex items-center gap-1">
                  <Mail size={11} className="text-[#A3937D] shrink-0" />
                  <span className="truncate">{employee.email}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#A3937D]/15">
              <button
                type="button"
                onClick={() => onViewDetails(employee)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors mr-auto"
              >
                <Eye size={13} />
                <span>Details</span>
              </button>

              <button
                type="button"
                onClick={() => onEdit(employee)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] hover:border-[#D99A32] hover:bg-white px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
              >
                <Pencil size={13} />
                <span>Edit</span>
              </button>

              <button
                type="button"
                onClick={() => onDelete(employee)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white text-red-700 hover:bg-red-50 px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <Trash2 size={13} />
                <span>Delete</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default EmployeesTable;
