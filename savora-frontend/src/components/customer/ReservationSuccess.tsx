import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, Info, X } from "lucide-react";

export interface ReservationRequestData {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  specialRequest: string;
}

interface ReservationSuccessProps {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
  reservation: ReservationRequestData | null;
}

function formatTimeDisplay(time24: string): string {
  if (!time24) return "—";
  const [hoursStr, minutesStr] = time24.split(":");
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time24;
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
}

function formatDateDisplay(dateStr: string): string {
  if (!dateStr) return "—";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ReservationSuccess({
  open,
  onClose,
  onReset,
  reservation,
}: ReservationSuccessProps) {
  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  if (!open || !reservation) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-summary-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close summary"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
            <ClipboardCheck size={26} />
          </div>

          <span className="inline-block mt-4 px-3 py-1 rounded-full bg-[#D99A32]/15 text-[#241811] text-[11px] uppercase tracking-[0.18em] font-semibold">
            Local Preview
          </span>

          <h2
            id="reservation-summary-title"
            className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.01em] text-[#241811] mt-2"
          >
            Reservation Request Summary
          </h2>
        </div>

        {/* Submitted Details */}
        <dl className="mt-6 rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 divide-y divide-[#A3937D]/20 text-sm">
          <div className="px-4 py-3 flex justify-between gap-4">
            <dt className="text-[#A3937D]">Guest Name</dt>
            <dd className="font-semibold text-[#241811] text-right">
              {reservation.fullName}
            </dd>
          </div>
          <div className="px-4 py-3 flex justify-between gap-4">
            <dt className="text-[#A3937D]">Date</dt>
            <dd className="font-semibold text-[#241811] text-right">
              {formatDateDisplay(reservation.date)}
            </dd>
          </div>
          <div className="px-4 py-3 flex justify-between gap-4">
            <dt className="text-[#A3937D]">Time</dt>
            <dd className="font-semibold text-[#241811] text-right">
              {formatTimeDisplay(reservation.time)}
            </dd>
          </div>
          <div className="px-4 py-3 flex justify-between gap-4">
            <dt className="text-[#A3937D]">Party Size</dt>
            <dd className="font-semibold text-[#241811] text-right">
              {reservation.guests}{" "}
              {Number(reservation.guests) === 1 ? "Guest" : "Guests"}
            </dd>
          </div>
          <div className="px-4 py-3 flex justify-between gap-4">
            <dt className="text-[#A3937D]">Occasion</dt>
            <dd className="font-semibold text-[#241811] text-right">
              {reservation.occasion || "None specified"}
            </dd>
          </div>
          {reservation.specialRequest.trim() && (
            <div className="px-4 py-3">
              <dt className="text-[#A3937D]">Special Request</dt>
              <dd className="text-[#241811]/85 mt-1 leading-relaxed">
                {reservation.specialRequest}
              </dd>
            </div>
          )}
        </dl>

        {/* Honest Preview Notice */}
        <div className="mt-5 rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
          <Info size={18} className="text-[#D99A32] shrink-0 mt-0.5" />
          <p className="text-[#F5F0E5]/85">
            This is a local preview of your reservation request. No table has
            been reserved yet—live booking confirmation requires backend
            integration.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-[#241811]/30 py-3 px-5 text-xs uppercase tracking-[0.16em] font-semibold text-[#241811] hover:border-[#241811] hover:bg-[#F5F0E5] transition-colors"
          >
            Edit Request
          </button>

          <button
            type="button"
            onClick={onReset}
            className="flex-1 rounded-full bg-[#D99A32] py-3 px-5 text-xs uppercase tracking-[0.16em] font-semibold text-[#241811] hover:bg-[#C28624] transition-colors"
          >
            Reset &amp; New Request
          </button>
        </div>

        <div className="mt-4 text-center">
          <Link
            to="/"
            className="text-xs uppercase tracking-[0.16em] text-[#A3937D] hover:text-[#241811] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ReservationSuccess;
