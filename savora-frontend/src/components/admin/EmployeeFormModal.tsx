import { useEffect, useState } from "react";
import { Pencil, UserPlus, X } from "lucide-react";

import {
  EMPLOYEE_DEPARTMENTS,
  EMPLOYEE_SHIFTS,
  EMPLOYEE_STATUS_LIST,
  EMPLOYMENT_TYPES,
  getTodayLocalDate,
  type Employee,
  type EmployeeDepartment,
  type EmployeeDutyStatus,
  type EmployeeShift,
  type EmploymentType,
} from "../../types/employee";

interface ExistingEmployeeIdentity {
  id: number;
  staffCode: string;
  email: string;
}

interface EmployeeFormModalProps {
  mode: "add" | "edit";
  isOpen: boolean;
  initialEmployee?: Employee | null;
  suggestedStaffCode: string;
  existingIdentities: ExistingEmployeeIdentity[];
  onClose: () => void;
  onSubmit: (data: Omit<Employee, "id">) => void;
}

interface FormErrors {
  staffCode?: string;
  fullName?: string;
  roleTitle?: string;
  department?: string;
  shift?: string;
  phone?: string;
  email?: string;
  joinDate?: string;
  emergencyContact?: string;
}

function EmployeeFormModalContent({
  mode,
  initialEmployee,
  suggestedStaffCode,
  existingIdentities,
  onClose,
  onSubmit,
}: Omit<EmployeeFormModalProps, "isOpen">) {
  const isEdit = mode === "edit" && Boolean(initialEmployee);

  const [staffCode, setStaffCode] = useState(
    isEdit && initialEmployee ? initialEmployee.staffCode : suggestedStaffCode
  );
  const [fullName, setFullName] = useState(
    isEdit && initialEmployee ? initialEmployee.fullName : ""
  );
  const [roleTitle, setRoleTitle] = useState(
    isEdit && initialEmployee ? initialEmployee.roleTitle : ""
  );
  const [department, setDepartment] = useState<EmployeeDepartment>(
    isEdit && initialEmployee ? initialEmployee.department : "Service"
  );
  const [shift, setShift] = useState<EmployeeShift>(
    isEdit && initialEmployee ? initialEmployee.shift : "Evening"
  );
  const [employmentType, setEmploymentType] = useState<EmploymentType>(
    isEdit && initialEmployee ? initialEmployee.employmentType : "Full-Time"
  );
  const [status, setStatus] = useState<EmployeeDutyStatus>(
    isEdit && initialEmployee ? initialEmployee.status : "Scheduled"
  );
  const [phone, setPhone] = useState(
    isEdit && initialEmployee ? initialEmployee.phone : ""
  );
  const [email, setEmail] = useState(
    isEdit && initialEmployee ? initialEmployee.email : ""
  );
  const [joinDate, setJoinDate] = useState(
    isEdit && initialEmployee ? initialEmployee.joinDate : getTodayLocalDate()
  );
  const [emergencyContact, setEmergencyContact] = useState(
    isEdit && initialEmployee ? initialEmployee.emergencyContact : ""
  );
  const [notes, setNotes] = useState(
    isEdit && initialEmployee ? initialEmployee.notes ?? "" : ""
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;

    const nextErrors: FormErrors = {};
    const normalizedCode = staffCode.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedCode) {
      nextErrors.staffCode = "Staff code is required (e.g. EMP-115).";
    } else {
      const codeTaken = existingIdentities.some(
        (entry) =>
          entry.staffCode.trim().toUpperCase() === normalizedCode &&
          (!isEdit || entry.id !== initialEmployee?.id)
      );
      if (codeTaken) {
        nextErrors.staffCode =
          "This staff code is already assigned to another employee.";
      }
    }

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Full name must be at least 2 characters.";
    }

    if (roleTitle.trim().length < 2) {
      nextErrors.roleTitle = "Role title is required.";
    }

    if (!EMPLOYEE_DEPARTMENTS.includes(department)) {
      nextErrors.department = "Select a valid department.";
    }

    if (!EMPLOYEE_SHIFTS.includes(shift)) {
      nextErrors.shift = "Select a valid shift.";
    }

    const phoneDigits = phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      nextErrors.phone = "Enter a valid phone number (10 to 15 digits).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    } else {
      const emailTaken = existingIdentities.some(
        (entry) =>
          entry.email.trim().toLowerCase() === normalizedEmail &&
          (!isEdit || entry.id !== initialEmployee?.id)
      );
      if (emailTaken) {
        nextErrors.email =
          "An employee with this email already exists in the roster.";
      }
    }

    if (!joinDate) {
      nextErrors.joinDate = "Join date is required.";
    }

    if (emergencyContact.trim().length < 5) {
      nextErrors.emergencyContact =
        "Provide an emergency contact name and number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    onSubmit({
      staffCode: normalizedCode,
      fullName: fullName.trim(),
      roleTitle: roleTitle.trim(),
      department,
      shift,
      employmentType,
      status,
      phone: phone.trim(),
      email: email.trim(),
      joinDate,
      emergencyContact: emergencyContact.trim(),
      notes: notes.trim() || undefined,
    });
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="employee-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close employee modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-[#A3937D]/20 pr-10">
          <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
            {isEdit ? <Pencil size={17} /> : <UserPlus size={18} />}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D99A32]">
              {isEdit ? "Update Staff Profile" : "New Roster Entry"}
            </p>
            <h2
              id="employee-form-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] leading-tight"
            >
              {isEdit ? "Edit Employee" : "Add Employee"}
            </h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Full Name & Staff Code */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="emp-fullName"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="emp-fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="e.g. Rohan Deshpande"
                className={`${inputClass} ${
                  errors.fullName ? "border-red-600" : ""
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-staffCode"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Staff Code *
              </label>
              <input
                id="emp-staffCode"
                type="text"
                value={staffCode}
                onChange={(e) => {
                  setStaffCode(e.target.value);
                  setErrors((prev) => ({ ...prev, staffCode: undefined }));
                }}
                placeholder="EMP-115"
                className={`${inputClass} uppercase tabular-nums ${
                  errors.staffCode ? "border-red-600" : ""
                }`}
              />
              {errors.staffCode && (
                <p className="mt-1 text-xs text-red-700">{errors.staffCode}</p>
              )}
            </div>
          </div>

          {/* Role Title & Department */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="emp-roleTitle"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Role Title *
              </label>
              <input
                id="emp-roleTitle"
                type="text"
                value={roleTitle}
                onChange={(e) => {
                  setRoleTitle(e.target.value);
                  setErrors((prev) => ({ ...prev, roleTitle: undefined }));
                }}
                placeholder="e.g. Sous Chef"
                className={`${inputClass} ${
                  errors.roleTitle ? "border-red-600" : ""
                }`}
              />
              {errors.roleTitle && (
                <p className="mt-1 text-xs text-red-700">{errors.roleTitle}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-department"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Department *
              </label>
              <select
                id="emp-department"
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value as EmployeeDepartment);
                  setErrors((prev) => ({ ...prev, department: undefined }));
                }}
                className={`${inputClass} cursor-pointer`}
              >
                {EMPLOYEE_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="mt-1 text-xs text-red-700">{errors.department}</p>
              )}
            </div>
          </div>

          {/* Shift, Employment Type & Duty Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="emp-shift"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Shift *
              </label>
              <select
                id="emp-shift"
                value={shift}
                onChange={(e) => {
                  setShift(e.target.value as EmployeeShift);
                  setErrors((prev) => ({ ...prev, shift: undefined }));
                }}
                className={`${inputClass} cursor-pointer`}
              >
                {EMPLOYEE_SHIFTS.map((shiftOption) => (
                  <option key={shiftOption} value={shiftOption}>
                    {shiftOption}
                  </option>
                ))}
              </select>
              {errors.shift && (
                <p className="mt-1 text-xs text-red-700">{errors.shift}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-employmentType"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Employment Type
              </label>
              <select
                id="emp-employmentType"
                value={employmentType}
                onChange={(e) =>
                  setEmploymentType(e.target.value as EmploymentType)
                }
                className={`${inputClass} cursor-pointer`}
              >
                {EMPLOYMENT_TYPES.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="emp-status"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Duty Status
              </label>
              <select
                id="emp-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as EmployeeDutyStatus)
                }
                className={`${inputClass} cursor-pointer`}
              >
                {EMPLOYEE_STATUS_LIST.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Phone & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="emp-phone"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Phone *
              </label>
              <input
                id="emp-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="e.g. +91 98200 11015"
                className={`${inputClass} tabular-nums ${
                  errors.phone ? "border-red-600" : ""
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-email"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Email *
              </label>
              <input
                id="emp-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="e.g. name@example.com"
                className={`${inputClass} ${
                  errors.email ? "border-red-600" : ""
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Join Date & Emergency Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="emp-joinDate"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Join Date *
              </label>
              <input
                id="emp-joinDate"
                type="date"
                value={joinDate}
                onChange={(e) => {
                  setJoinDate(e.target.value);
                  setErrors((prev) => ({ ...prev, joinDate: undefined }));
                }}
                className={`${inputClass} ${
                  errors.joinDate ? "border-red-600" : ""
                }`}
              />
              {errors.joinDate && (
                <p className="mt-1 text-xs text-red-700">{errors.joinDate}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="emp-emergencyContact"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Emergency Contact *
              </label>
              <input
                id="emp-emergencyContact"
                type="text"
                value={emergencyContact}
                onChange={(e) => {
                  setEmergencyContact(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    emergencyContact: undefined,
                  }));
                }}
                placeholder="e.g. Priya Deshpande · +91 98200 11099"
                className={`${inputClass} ${
                  errors.emergencyContact ? "border-red-600" : ""
                }`}
              />
              {errors.emergencyContact && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.emergencyContact}
                </p>
              )}
            </div>
          </div>

          {/* Internal Manager Notes */}
          <div>
            <label
              htmlFor="emp-notes"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
            >
              Internal Manager Notes (Optional)
            </label>
            <textarea
              id="emp-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Station certifications, leave coverage, or floor responsibilities..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="pt-4 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitted}
              className="px-6 py-2.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] disabled:opacity-60 text-[#241811] text-sm font-semibold transition-colors shadow-sm"
            >
              {isEdit ? "Save Changes" : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EmployeeFormModal({
  mode,
  isOpen,
  initialEmployee,
  suggestedStaffCode,
  existingIdentities,
  onClose,
  onSubmit,
}: EmployeeFormModalProps) {
  if (!isOpen) return null;
  if (mode === "edit" && !initialEmployee) return null;

  return (
    <EmployeeFormModalContent
      key={
        mode === "edit" && initialEmployee
          ? `edit-${initialEmployee.id}`
          : "add"
      }
      mode={mode}
      initialEmployee={initialEmployee}
      suggestedStaffCode={suggestedStaffCode}
      existingIdentities={existingIdentities}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

export default EmployeeFormModal;
