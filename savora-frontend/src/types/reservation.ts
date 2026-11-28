export type ReservationStatus =
  | "Pending"
  | "Confirmed"
  | "Seated"
  | "Completed"
  | "Cancelled"
  | "No-Show";

export interface Reservation {
  id: number;
  bookingCode: string;
  fullName: string;
  phone: string;
  email: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm (24h)
  guests: number;
  occasion: string;
  specialRequest: string;
  table: string | null;
  status: ReservationStatus;
  notes?: string;
}

export const RESERVATION_STATUS_LIST: ReservationStatus[] = [
  "Pending",
  "Confirmed",
  "Seated",
  "Completed",
  "Cancelled",
  "No-Show",
];

export const RESERVATION_TABLES: string[] = Array.from(
  { length: 12 },
  (_, index) => `T${index + 1}`
);

export const OCCASION_OPTIONS: string[] = [
  "Birthday",
  "Anniversary",
  "Business Meeting",
  "Date Night",
  "Family Dinner",
  "Celebration",
];

export const RESERVATION_TIME_SLOTS: { label: string; value: string }[] = [
  { label: "11:00 AM", value: "11:00" },
  { label: "11:30 AM", value: "11:30" },
  { label: "12:00 PM", value: "12:00" },
  { label: "12:30 PM", value: "12:30" },
  { label: "1:00 PM", value: "13:00" },
  { label: "1:30 PM", value: "13:30" },
  { label: "2:00 PM", value: "14:00" },
  { label: "6:30 PM", value: "18:30" },
  { label: "7:00 PM", value: "19:00" },
  { label: "7:30 PM", value: "19:30" },
  { label: "8:00 PM", value: "20:00" },
  { label: "8:30 PM", value: "20:30" },
  { label: "9:00 PM", value: "21:00" },
  { label: "9:30 PM", value: "21:30" },
];

export const VALID_RESERVATION_TRANSITIONS: Record<
  ReservationStatus,
  readonly ReservationStatus[]
> = {
  Pending: ["Confirmed", "Cancelled"],
  Confirmed: ["Seated", "Cancelled", "No-Show"],
  Seated: ["Completed"],
  Completed: [],
  Cancelled: [],
  "No-Show": [],
};

export const PRIMARY_NEXT_STATUS: Partial<
  Record<ReservationStatus, ReservationStatus>
> = {
  Pending: "Confirmed",
  Confirmed: "Seated",
  Seated: "Completed",
};

export const PRIMARY_ACTION_LABEL: Partial<Record<ReservationStatus, string>> =
  {
    Pending: "Confirm",
    Confirmed: "Seat Guest",
    Seated: "Complete",
  };

export function canTransitionReservationStatus(
  from: ReservationStatus,
  to: ReservationStatus
): boolean {
  return VALID_RESERVATION_TRANSITIONS[from].includes(to);
}

export function isTerminalReservationStatus(status: ReservationStatus): boolean {
  return VALID_RESERVATION_TRANSITIONS[status].length === 0;
}

export function getLocalDateString(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatReservationTime(timeStr: string): string {
  const [hourPart, minutePart] = timeStr.split(":");
  const hourNum = Number(hourPart);
  if (Number.isNaN(hourNum) || !minutePart) {
    return timeStr;
  }
  const period = hourNum >= 12 ? "PM" : "AM";
  const displayHour = hourNum % 12 === 0 ? 12 : hourNum % 12;
  return `${displayHour}:${minutePart} ${period}`;
}

export function formatReservationDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) {
    return dateStr;
  }

  const today = getLocalDateString(0);
  const tomorrow = getLocalDateString(1);
  const yesterday = getLocalDateString(-1);

  const parsed = new Date(year, month - 1, day);
  const shortDate = parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  if (dateStr === today) return `Today · ${shortDate}`;
  if (dateStr === tomorrow) return `Tomorrow · ${shortDate}`;
  if (dateStr === yesterday) return `Yesterday · ${shortDate}`;

  return parsed.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
