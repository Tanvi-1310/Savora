export type EmployeeDepartment =
  | "Culinary"
  | "Service"
  | "Management"
  | "Bar & Beverage"
  | "Host & Concierge";

export type EmployeeShift = "Morning" | "Evening" | "Full Day";

export type EmploymentType = "Full-Time" | "Part-Time";

export type EmployeeDutyStatus =
  | "On Duty"
  | "Scheduled"
  | "Off Duty"
  | "On Leave";

export interface Employee {
  id: number;
  staffCode: string;
  fullName: string;
  roleTitle: string;
  department: EmployeeDepartment;
  shift: EmployeeShift;
  employmentType: EmploymentType;
  status: EmployeeDutyStatus;
  phone: string;
  email: string;
  joinDate: string; // YYYY-MM-DD
  emergencyContact: string;
  notes?: string;
}

export const EMPLOYEE_DEPARTMENTS: EmployeeDepartment[] = [
  "Culinary",
  "Service",
  "Management",
  "Bar & Beverage",
  "Host & Concierge",
];

export const EMPLOYEE_SHIFTS: EmployeeShift[] = [
  "Morning",
  "Evening",
  "Full Day",
];

export const EMPLOYMENT_TYPES: EmploymentType[] = ["Full-Time", "Part-Time"];

export const EMPLOYEE_STATUS_LIST: EmployeeDutyStatus[] = [
  "On Duty",
  "Scheduled",
  "Off Duty",
  "On Leave",
];

export const SHIFT_WINDOW_LABEL: Record<EmployeeShift, string> = {
  Morning: "8:00 AM – 4:00 PM",
  Evening: "4:00 PM – 11:30 PM",
  "Full Day": "10:30 AM – 10:30 PM",
};

export function formatJoinDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;

  const parsed = new Date(year, month - 1, day);
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getTodayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
