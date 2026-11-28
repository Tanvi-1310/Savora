import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock3,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Save,
  Sparkles,
  User,
  Users,
  Utensils,
  X,
} from "lucide-react";

import ReservationStatusBadge from "./ReservationStatusBadge";
import {
  canTransitionReservationStatus,
  formatReservationDate,
  formatReservationTime,
  isTerminalReservationStatus,
  PRIMARY_ACTION_LABEL,
  PRIMARY_NEXT_STATUS,
  RESERVATION_TABLES,
  type Reservation,
  type ReservationStatus,
} from "../../types/reservation";

interface ReservationDetailsModalProps {
  reservation: Reservation | null;
  onClose: () => void;
  onUpdateStatus: (reservationId: number, nextStatus: ReservationStatus) => void;
  onAssignTable: (reservationId: number, table: string | null) => void;
  onUpdateNotes: (reservationId: number, notes: string) => void;
}

interface ReservationDetailsContentProps {
  reservation: Reservation;
  onClose: () => void;
  onUpdateStatus: (reservationId: number, nextStatus: ReservationStatus) => void;
  onAssignTable: (reservationId: number, table: string | null) => void;
  onUpdateNotes: (reservationId: number, notes: string) => void;
}

type ConfirmableTerminalStatus = "Cancelled" | "No-Show";

function ReservationDetailsContent({
  reservation,
  onClose,
  onUpdateStatus,
  onAssignTable,
  onUpdateNotes,
}: ReservationDetailsContentProps) {
  const [confirmAction, setConfirmAction] =
    useState<ConfirmableTerminalStatus | null>(null);
  const [notesDraft, setNotesDraft] = useState(reservation.notes ?? "");
  const [notesSavedNotice, setNotesSavedNotice] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const nextStatus = PRIMARY_NEXT_STATUS[reservation.status];
  const nextLabel = PRIMARY_ACTION_LABEL[reservation.status];
  const canCancel = canTransitionReservationStatus(
    reservation.status,
    "Cancelled"
  );
  const canMarkNoShow = canTransitionReservationStatus(
    reservation.status,
    "No-Show"
  );
  const isTerminal = isTerminalReservationStatus(reservation.status);
  const notesChanged = notesDraft.trim() !== (reservation.notes ?? "").trim();

  const handleSaveNotes = () => {
    onUpdateNotes(reservation.id, notesDraft.trim());
    setNotesSavedNotice(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-details-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation details"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="pb-5 border-b border-[#A3937D]/20 pr-10">
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Reservation Ticket · Session Demo
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            <h2
              id="reservation-details-title"
              className="font-serif text-3xl font-semibold text-[#241811] tabular-nums"
            >
              {reservation.bookingCode}
            </h2>
            <ReservationStatusBadge status={reservation.status} />
          </div>
        </div>

        {/* Guest Contact & Booking Metadata */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <User size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Guest Name
              </span>
              <span className="font-semibold text-sm text-[#241811] truncate block">
                {reservation.fullName}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Users size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Party Size
              </span>
              <span className="font-semibold text-sm text-[#241811] tabular-nums block">
                {reservation.guests}{" "}
                {reservation.guests === 1 ? "Guest" : "Guests"}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Phone size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Phone Number
              </span>
              <span className="font-semibold text-[#241811] tabular-nums block truncate">
                {reservation.phone}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Mail size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Email Address
              </span>
              <span className="font-semibold text-[#241811] block truncate">
                {reservation.email}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Calendar size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Date
              </span>
              <span className="font-semibold text-[#241811] tabular-nums block">
                {formatReservationDate(reservation.date)} ({reservation.date})
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3.5 py-3 flex items-center gap-3">
            <Clock3 size={16} className="text-[#D99A32] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                Seating Time
              </span>
              <span className="font-semibold text-[#241811] tabular-nums block">
                {formatReservationTime(reservation.time)}
              </span>
            </div>
          </div>
        </div>

        {/* Table Assignment & Occasion */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-[#A3937D]/25 p-4">
            <label
              htmlFor="details-table-selector"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]"
            >
              <Utensils size={14} className="text-[#D99A32]" />
              <span>Table Assignment</span>
            </label>

            <select
              id="details-table-selector"
              disabled={isTerminal}
              value={reservation.table ?? ""}
              onChange={(e) =>
                onAssignTable(reservation.id, e.target.value || null)
              }
              className="mt-2.5 w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm font-semibold text-[#241811] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
            >
              <option value="">Unassigned</option>
              {RESERVATION_TABLES.map((tableName) => (
                <option key={tableName} value={tableName}>
                  Table {tableName}
                </option>
              ))}
            </select>

            <p className="text-[11px] text-[#A3937D] mt-2">
              {isTerminal
                ? "Table assignment is locked for terminal reservations."
                : "Manual host table assignment for this session."}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#A3937D]/25 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                <Sparkles size={14} className="text-[#D99A32]" />
                <span>Occasion</span>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#241811]">
                {reservation.occasion || "Standard Dining"}
              </p>
            </div>
            <p className="text-[11px] text-[#A3937D] mt-2">
              Captured from guest request details.
            </p>
          </div>
        </div>

        {/* Special Requests */}
        <div className="mt-5 rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
          <MessageSquare
            size={16}
            className="text-[#D99A32] shrink-0 mt-0.5"
          />
          <div>
            <p className="uppercase tracking-[0.14em] text-[#D99A32] font-semibold">
              Special Requests
            </p>
            <p className="text-[#F5F0E5]/85 mt-1">
              {reservation.specialRequest.trim()
                ? reservation.specialRequest
                : "No special requests submitted for this booking."}
            </p>
          </div>
        </div>

        {/* Internal Host Notes */}
        <div className="mt-5 rounded-2xl bg-white border border-[#A3937D]/25 p-4">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="reservation-internal-notes"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]"
            >
              <FileText size={14} className="text-[#D99A32]" />
              <span>Internal Host Notes</span>
            </label>

            {notesSavedNotice && !notesChanged && (
              <span className="text-[11px] font-semibold text-[#6F7356]">
                Saved to session
              </span>
            )}
          </div>

          <textarea
            id="reservation-internal-notes"
            rows={2}
            value={notesDraft}
            onChange={(e) => {
              setNotesDraft(e.target.value);
              setNotesSavedNotice(false);
            }}
            placeholder="Add seating preferences, allergy alerts, or host floor notes..."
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
                <span>Save Note</span>
              </button>
            </div>
          )}
        </div>

        {/* Confirmation Guard for Cancellation / No-Show */}
        {confirmAction &&
          canTransitionReservationStatus(reservation.status, confirmAction) && (
            <div className="mt-5 rounded-2xl bg-red-50 border border-red-200 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  size={18}
                  className="text-red-700 shrink-0 mt-0.5"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-red-900">
                    {confirmAction === "Cancelled"
                      ? `Cancel reservation ${reservation.bookingCode}?`
                      : `Mark ${reservation.bookingCode} as No-Show?`}
                  </p>
                  <p className="text-xs text-red-800/80 mt-1">
                    {confirmAction} is a terminal status and cannot be changed
                    later in this session. Updates are stored locally only and do
                    not notify the guest.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateStatus(reservation.id, confirmAction);
                        setConfirmAction(null);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-red-700 text-white text-xs font-semibold hover:bg-red-800 transition-colors"
                    >
                      Confirm {confirmAction}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmAction(null)}
                      className="px-3.5 py-1.5 rounded-xl border border-red-300 bg-white text-red-900 text-xs font-semibold hover:bg-red-100 transition-colors"
                    >
                      Keep Status
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        {/* Modal Footer Actions */}
        <div className="mt-6 pt-5 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {canCancel && confirmAction !== "Cancelled" && (
              <button
                type="button"
                onClick={() => setConfirmAction("Cancelled")}
                className="px-4 py-2.5 rounded-xl border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition-colors"
              >
                Cancel Booking
              </button>
            )}

            {canMarkNoShow && confirmAction !== "No-Show" && (
              <button
                type="button"
                onClick={() => setConfirmAction("No-Show")}
                className="px-4 py-2.5 rounded-xl border border-[#A3937D]/45 text-[#241811]/85 text-xs font-semibold hover:bg-[#F5F0E5] transition-colors"
              >
                Mark No-Show
              </button>
            )}

            {isTerminal && (
              <span className="text-xs text-[#A3937D]">
                Final status reached ({reservation.status}).
              </span>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Close
            </button>

            {nextStatus && nextLabel && (
              <button
                type="button"
                onClick={() => onUpdateStatus(reservation.id, nextStatus)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-sm font-semibold transition-colors shadow-sm"
              >
                <span>{nextLabel}</span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReservationDetailsModal({
  reservation,
  onClose,
  onUpdateStatus,
  onAssignTable,
  onUpdateNotes,
}: ReservationDetailsModalProps) {
  if (!reservation) return null;

  return (
    <ReservationDetailsContent
      key={`${reservation.id}-${reservation.status}`}
      reservation={reservation}
      onClose={onClose}
      onUpdateStatus={onUpdateStatus}
      onAssignTable={onAssignTable}
      onUpdateNotes={onUpdateNotes}
    />
  );
}

export default ReservationDetailsModal;
