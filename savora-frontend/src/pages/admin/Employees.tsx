import { useMemo, useState } from "react";
import { CalendarClock, Plus, UserCheck, Users, UserX } from "lucide-react";

import DashboardCard from "../../components/admin/DashboardCard";
import EmployeeFilters, {
  type EmployeeDepartmentFilter,
  type EmployeeShiftFilter,
  type EmployeeSortOption,
  type EmployeeStatusFilter,
} from "../../components/admin/EmployeeFilters";
import EmployeesTable from "../../components/admin/EmployeesTable";
import EmployeeFormModal from "../../components/admin/EmployeeFormModal";
import EmployeeDetailsModal from "../../components/admin/EmployeeDetailsModal";
import DeleteEmployeeModal from "../../components/admin/DeleteEmployeeModal";
import { initialEmployees } from "../../data/employees";
import type {
  Employee,
  EmployeeDutyStatus,
  EmployeeShift,
} from "../../types/employee";

const SHIFT_ORDER: Record<EmployeeShift, number> = {
  Morning: 1,
  Evening: 2,
  "Full Day": 3,
};

function generateSuggestedStaffCode(existing: Employee[]): string {
  const existingCodes = new Set(
    existing.map((emp) => emp.staffCode.trim().toUpperCase())
  );
  let maxNumber = existing.reduce((max, emp) => {
    const match = /^EMP-(\d+)$/i.exec(emp.staffCode.trim());
    if (!match) return max;
    const parsed = Number(match[1]);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 100);

  do {
    maxNumber += 1;
  } while (existingCodes.has(`EMP-${maxNumber}`));

  return `EMP-${maxNumber}`;
}

function Employees() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<EmployeeStatusFilter>("All");
  const [selectedDepartment, setSelectedDepartment] =
    useState<EmployeeDepartmentFilter>("All");
  const [selectedShift, setSelectedShift] =
    useState<EmployeeShiftFilter>("All");
  const [sortBy, setSortBy] = useState<EmployeeSortOption>("name");

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<number | null>(
    null
  );
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(
    null
  );
  const [deletingEmployeeId, setDeletingEmployeeId] = useState<number | null>(
    null
  );

  const editingEmployee = useMemo(
    () => employees.find((emp) => emp.id === editingEmployeeId) ?? null,
    [employees, editingEmployeeId]
  );

  const selectedEmployee = useMemo(
    () => employees.find((emp) => emp.id === selectedEmployeeId) ?? null,
    [employees, selectedEmployeeId]
  );

  const deletingEmployee = useMemo(
    () => employees.find((emp) => emp.id === deletingEmployeeId) ?? null,
    [employees, deletingEmployeeId]
  );

  const existingIdentities = useMemo(
    () =>
      employees.map((emp) => ({
        id: emp.id,
        staffCode: emp.staffCode,
        email: emp.email,
      })),
    [employees]
  );

  const suggestedStaffCode = useMemo(
    () => generateSuggestedStaffCode(employees),
    [employees]
  );

  // Dynamically computed KPI counts from current roster state
  const kpis = useMemo(() => {
    let onDuty = 0;
    let scheduled = 0;
    let offDuty = 0;
    let onLeave = 0;
    let fullTimeCount = 0;

    for (const emp of employees) {
      if (emp.employmentType === "Full-Time") {
        fullTimeCount += 1;
      }
      switch (emp.status) {
        case "On Duty":
          onDuty += 1;
          break;
        case "Scheduled":
          scheduled += 1;
          break;
        case "Off Duty":
          offDuty += 1;
          break;
        case "On Leave":
          onLeave += 1;
          break;
      }
    }

    return {
      totalStaff: employees.length,
      fullTimeCount,
      onDuty,
      scheduled,
      offDuty,
      onLeave,
      unavailable: offDuty + onLeave,
    };
  }, [employees]);

  // Apply department & shift scopes before counting status tabs
  const attributeScopedEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesDept =
        selectedDepartment === "All" || emp.department === selectedDepartment;
      const matchesShift =
        selectedShift === "All" || emp.shift === selectedShift;
      return matchesDept && matchesShift;
    });
  }, [employees, selectedDepartment, selectedShift]);

  const statusCounts = useMemo(() => {
    const counts: Record<EmployeeStatusFilter, number> = {
      All: attributeScopedEmployees.length,
      "On Duty": 0,
      Scheduled: 0,
      "Off Duty": 0,
      "On Leave": 0,
    };

    for (const emp of attributeScopedEmployees) {
      counts[emp.status] += 1;
    }

    return counts;
  }, [attributeScopedEmployees]);

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matched = attributeScopedEmployees.filter((emp) => {
      const matchesStatus =
        selectedStatus === "All" || emp.status === selectedStatus;

      const matchesSearch =
        !query ||
        emp.fullName.toLowerCase().includes(query) ||
        emp.staffCode.toLowerCase().includes(query) ||
        emp.roleTitle.toLowerCase().includes(query) ||
        emp.phone.toLowerCase().includes(query) ||
        emp.email.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case "department":
        sorted.sort(
          (a, b) =>
            a.department.localeCompare(b.department) ||
            a.fullName.localeCompare(b.fullName)
        );
        break;
      case "shift":
        sorted.sort(
          (a, b) =>
            SHIFT_ORDER[a.shift] - SHIFT_ORDER[b.shift] ||
            a.fullName.localeCompare(b.fullName)
        );
        break;
      case "join-newest":
        sorted.sort(
          (a, b) =>
            b.joinDate.localeCompare(a.joinDate) ||
            a.fullName.localeCompare(b.fullName)
        );
        break;
      case "name":
      default:
        sorted.sort((a, b) => a.fullName.localeCompare(b.fullName));
        break;
    }

    return sorted;
  }, [attributeScopedEmployees, search, selectedStatus, sortBy]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    selectedStatus !== "All" ||
    selectedDepartment !== "All" ||
    selectedShift !== "All" ||
    sortBy !== "name";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedStatus("All");
    setSelectedDepartment("All");
    setSelectedShift("All");
    setSortBy("name");
  };

  const handleAddEmployee = (payload: Omit<Employee, "id">) => {
    setEmployees((prev) => {
      const nextId = prev.reduce((max, emp) => Math.max(max, emp.id), 0) + 1;
      return [{ ...payload, id: nextId }, ...prev];
    });
    setAddModalOpen(false);
  };

  const handleEditEmployee = (payload: Omit<Employee, "id">) => {
    if (editingEmployeeId === null) return;
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === editingEmployeeId ? { ...payload, id: editingEmployeeId } : emp
      )
    );
    setEditingEmployeeId(null);
  };

  const handleDeleteEmployee = (id: number) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    setDeletingEmployeeId(null);
    if (selectedEmployeeId === id) {
      setSelectedEmployeeId(null);
    }
  };

  const handleChangeShift = (employeeId: number, nextShift: EmployeeShift) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId ? { ...emp, shift: nextShift } : emp
      )
    );
  };

  const handleChangeStatus = (
    employeeId: number,
    nextStatus: EmployeeDutyStatus
  ) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId ? { ...emp, status: nextStatus } : emp
      )
    );
  };

  const handleUpdateNotes = (employeeId: number, notes: string) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId ? { ...emp, notes: notes || undefined } : emp
      )
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Editorial Roster Header */}
      <section
        aria-label="Employees overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
            SAVORA / TEAM &amp; ROSTER
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-serif text-3xl sm:text-[2rem] font-semibold text-[#241811] leading-none">
              Employees.
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D99A32]">
              THE ART OF HOSPITALITY
            </span>
          </div>
          <p className="font-sans text-xs text-[#241811]/65 mt-2">
            Manage roles, shift coverage, and duty status across departments
            using fictional session demo data.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-4 py-2.5 text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
        >
          <Plus size={16} />
          <span>Add Employee</span>
        </button>
      </section>

      {/* KPI Summary Cards */}
      <section
        aria-label="Employee roster summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
      >
        <DashboardCard
          title="Total Staff"
          value={kpis.totalStaff}
          subtitle={`${kpis.fullTimeCount} full-time demo profiles`}
          accent="espresso"
          icon={<Users size={18} />}
        />

        <DashboardCard
          title="On Duty"
          value={kpis.onDuty}
          subtitle="Marked active in session"
          accent="sage"
          icon={<UserCheck size={18} />}
        />

        <DashboardCard
          title="Scheduled Today"
          value={kpis.scheduled}
          subtitle="Assigned upcoming shifts"
          accent="saffron"
          icon={<CalendarClock size={18} />}
        />

        <DashboardCard
          title="Unavailable"
          value={kpis.unavailable}
          subtitle={`${kpis.offDuty} off duty · ${kpis.onLeave} on leave`}
          accent="taupe"
          icon={<UserX size={18} />}
        />
      </section>

      {/* Search, Status Tabs, Department, Shift & Sort */}
      <EmployeeFilters
        search={search}
        onSearchChange={setSearch}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        selectedShift={selectedShift}
        onShiftChange={setSelectedShift}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filteredEmployees.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Desktop Roster Table & Responsive Mobile Cards */}
      <EmployeesTable
        employees={filteredEmployees}
        onViewDetails={(emp) => setSelectedEmployeeId(emp.id)}
        onEdit={(emp) => setEditingEmployeeId(emp.id)}
        onDelete={(emp) => setDeletingEmployeeId(emp.id)}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
        onAddEmployee={() => setAddModalOpen(true)}
      />

      {/* Add Employee Modal */}
      <EmployeeFormModal
        mode="add"
        isOpen={addModalOpen}
        suggestedStaffCode={suggestedStaffCode}
        existingIdentities={existingIdentities}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddEmployee}
      />

      {/* Edit Employee Modal */}
      <EmployeeFormModal
        mode="edit"
        isOpen={Boolean(editingEmployee)}
        initialEmployee={editingEmployee}
        suggestedStaffCode={suggestedStaffCode}
        existingIdentities={existingIdentities}
        onClose={() => setEditingEmployeeId(null)}
        onSubmit={handleEditEmployee}
      />

      {/* Employee Details Modal */}
      <EmployeeDetailsModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployeeId(null)}
        onChangeShift={handleChangeShift}
        onChangeStatus={handleChangeStatus}
        onUpdateNotes={handleUpdateNotes}
      />

      {/* Delete Confirmation Modal */}
      <DeleteEmployeeModal
        employee={deletingEmployee}
        onClose={() => setDeletingEmployeeId(null)}
        onConfirm={handleDeleteEmployee}
      />
    </div>
  );
}

export default Employees;
