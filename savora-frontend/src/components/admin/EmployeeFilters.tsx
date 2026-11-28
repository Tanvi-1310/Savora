import { ArrowUpDown, RotateCcw, Search, X } from "lucide-react";

import {
  EMPLOYEE_DEPARTMENTS,
  EMPLOYEE_SHIFTS,
  EMPLOYEE_STATUS_LIST,
  type EmployeeDepartment,
  type EmployeeDutyStatus,
  type EmployeeShift,
} from "../../types/employee";

export type EmployeeStatusFilter = "All" | EmployeeDutyStatus;
export type EmployeeDepartmentFilter = "All" | EmployeeDepartment;
export type EmployeeShiftFilter = "All" | EmployeeShift;
export type EmployeeSortOption = "name" | "department" | "shift" | "join-newest";

interface EmployeeFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatus: EmployeeStatusFilter;
  onStatusChange: (status: EmployeeStatusFilter) => void;
  statusCounts: Record<EmployeeStatusFilter, number>;
  selectedDepartment: EmployeeDepartmentFilter;
  onDepartmentChange: (department: EmployeeDepartmentFilter) => void;
  selectedShift: EmployeeShiftFilter;
  onShiftChange: (shift: EmployeeShiftFilter) => void;
  sortBy: EmployeeSortOption;
  onSortChange: (sort: EmployeeSortOption) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const statusTabs: EmployeeStatusFilter[] = ["All", ...EMPLOYEE_STATUS_LIST];

function EmployeeFilters({
  search,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  statusCounts,
  selectedDepartment,
  onDepartmentChange,
  selectedShift,
  onShiftChange,
  sortBy,
  onSortChange,
  resultCount,
  hasActiveFilters,
  onResetFilters,
}: EmployeeFiltersProps) {
  const controlClass =
    "rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 px-3.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <section
      aria-label="Filter and search employees"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-4"
    >
      {/* Status Tabs with Live Counts */}
      <div
        role="tablist"
        aria-label="Employee duty status filter"
        className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
      >
        {statusTabs.map((status) => {
          const isActive = selectedStatus === status;
          const count = statusCounts[status] ?? 0;

          return (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onStatusChange(status)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors ${
                isActive
                  ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
                  : "bg-[#F5F0E5]/80 text-[#241811]/80 border-[#A3937D]/30 hover:border-[#D99A32] hover:text-[#241811]"
              }`}
            >
              <span>{status}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                  isActive
                    ? "bg-[#D99A32] text-[#241811]"
                    : "bg-[#FAF7F0] text-[#A3937D]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search, Department, Shift, Sort & Reset Row */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pt-3 border-t border-[#A3937D]/20">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, staff code, role, phone, or email..."
            aria-label="Search employees by name, staff code, role, phone, or email"
            className={`${controlClass} w-full pl-10 pr-9 placeholder:text-[#A3937D]`}
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label htmlFor="admin-employee-department" className="sr-only">
            Filter by department
          </label>
          <select
            id="admin-employee-department"
            value={selectedDepartment}
            onChange={(e) =>
              onDepartmentChange(e.target.value as EmployeeDepartmentFilter)
            }
            className={`${controlClass} cursor-pointer min-w-[155px] flex-1 sm:flex-none`}
          >
            <option value="All">All Departments</option>
            {EMPLOYEE_DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <label htmlFor="admin-employee-shift" className="sr-only">
            Filter by shift
          </label>
          <select
            id="admin-employee-shift"
            value={selectedShift}
            onChange={(e) =>
              onShiftChange(e.target.value as EmployeeShiftFilter)
            }
            className={`${controlClass} cursor-pointer min-w-[130px] flex-1 sm:flex-none`}
          >
            <option value="All">All Shifts</option>
            {EMPLOYEE_SHIFTS.map((shift) => (
              <option key={shift} value={shift}>
                {shift}
              </option>
            ))}
          </select>

          <div className="relative flex-1 sm:flex-none">
            <ArrowUpDown
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
            />
            <label htmlFor="admin-employee-sort" className="sr-only">
              Sort employees
            </label>
            <select
              id="admin-employee-sort"
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as EmployeeSortOption)
              }
              className="w-full sm:w-auto appearance-none rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 pl-8 pr-8 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
            >
              <option value="name">Sort: Name A–Z</option>
              <option value="department">Sort: Department</option>
              <option value="shift">Sort: Shift</option>
              <option value="join-newest">Join Date: Newest First</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] px-3 py-2.5 text-xs font-semibold text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          )}

          <span className="text-xs font-medium text-[#A3937D] tabular-nums whitespace-nowrap px-1">
            {resultCount} {resultCount === 1 ? "member" : "members"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default EmployeeFilters;
