import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  Eye,
  MessageSquareText,
  SearchX,
  Users,
} from "lucide-react";

import ReservationStatusBadge from "./ReservationStatusBadge";
import {
  formatReservationDate,
  formatReservationTime,
  isTerminalReservationStatus,
  PRIMARY_ACTION_LABEL,
  PRIMARY_NEXT_STATUS,
  RESERVATION_TABLES,
  type Reservation,
  type ReservationStatus,
} from "../../types/reservation";

interface ReservationsListTableProps {
  reservations: Reservation[];
  onViewDetails: (reservation: Reservation) => void;
  onUpdateStatus: (reservationId: number, nextStatus: ReservationStatus) => void;
  onAssignTable: (reservationId: number, table: string | null) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onAddReservation: () => void;
}

function TableSelector({
  reservation,
  onAssignTable,
}: {
  reservation: Reservation;
  onAssignTable: (reservationId: number, table: string | null) => void;
}) {
  const isTerminal = isTerminalReservationStatus(reservation.status);

  if (isTerminal) {
    return (
      <span
        className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg border text-xs font-semibold tabular-nums ${
          reservation.table
            ? "bg-[#F5F0E5] border-[#A3937D]/25 text-[#241811]/75"
            : "bg-[#F5F0E5]/60 border-[#A3937D]/20 text-[#A3937D]"
        }`}
      >
        {reservation.table ?? "Unassigned"}
      </span>
    );
  }

  return (
    <div>
      <label
        htmlFor={`table-assign-${reservation.id}`}
        className="sr-only"
      >{`Assign table for ${reservation.fullName}`}</label>
      <select
        id={`table-assign-${reservation.id}`}
        value={reservation.table ?? ""}
        onChange={(e) =>
          onAssignTable(reservation.id, e.target.value || null)
        }
        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors cursor-pointer focus:outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 ${
          reservation.table
            ? "bg-[#F5F0E5] border-[#A3937D]/35 text-[#241811]"
            : "bg-[#D99A32]/10 border-[#D99A32]/40 text-[#241811]"
        }`}
      >
        <option value="">Unassigned</option>
        {RESERVATION_TABLES.map((tableName) => (
          <option key={tableName} value={tableName}>
            {tableName}
          </option>
        ))}
      </select>
    </div>
  );
}

function ReservationsListTable({
  reservations,
  onViewDetails,
  onUpdateStatus,
  onAssignTable,
  hasActiveFilters,
  onResetFilters,
  onAddReservation,
}: ReservationsListTableProps) {
  if (reservations.length === 0) {
    return (
      <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-10 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
          {hasActiveFilters ? (
            <SearchX size={22} />
          ) : (
            <CalendarCheck size={22} />
          )}
        </div>

        <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-4">
          {hasActiveFilters
            ? "No matching reservations found"
            : "No reservations in this session"}
        </h3>

        <p className="text-sm text-[#241811]/70 mt-1.5 max-w-md mx-auto">
          {hasActiveFilters
            ? "Try adjusting the status tab, date filter, search query, or sort order."
            : "Add a walk-in or phone booking to start managing guest seating."}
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
              onClick={onAddReservation}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#D99A32] text-[#241811] text-xs font-semibold hover:bg-[#C28624] transition-colors"
            >
              New Reservation
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden lg:block bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5F0E5] border-b border-[#A3937D]/25">
              <tr>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Booking / Guest
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Date &amp; Time
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Guests
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Table
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Occasion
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
              {reservations.map((reservation) => {
                const nextStatus = PRIMARY_NEXT_STATUS[reservation.status];
                const nextLabel = PRIMARY_ACTION_LABEL[reservation.status];
                const hasNoteOrRequest = Boolean(
                  reservation.specialRequest.trim() || reservation.notes?.trim()
                );

                return (
                  <tr
                    key={reservation.id}
                    className="border-b border-[#A3937D]/15 last:border-none hover:bg-[#F5F0E5]/55 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#241811]">
                          {reservation.fullName}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/25 text-[11px] font-semibold text-[#241811]/80 tabular-nums">
                          {reservation.bookingCode}
                        </span>
                      </div>
                      <p className="text-xs text-[#A3937D] mt-0.5 tabular-nums">
                        {reservation.phone}
                      </p>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <p className="text-sm font-medium text-[#241811] tabular-nums">
                        {formatReservationDate(reservation.date)}
                      </p>
                      <p className="text-xs text-[#A3937D] mt-0.5 tabular-nums">
                        {formatReservationTime(reservation.time)}
                      </p>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#241811] tabular-nums">
                        <Users size={14} className="text-[#A3937D]" />
                        <span>{reservation.guests}</span>
                      </span>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <TableSelector
                        reservation={reservation}
                        onAssignTable={onAssignTable}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-[#241811]/85 whitespace-nowrap">
                          {reservation.occasion || "Standard"}
                        </span>
                        {hasNoteOrRequest && (
                          <span
                            title="Includes special request or host notes"
                            className="text-[#D99A32]"
                            aria-label="Includes special request or host notes"
                          >
                            <MessageSquareText size={13} />
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <ReservationStatusBadge status={reservation.status} />
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        {nextStatus && nextLabel && (
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateStatus(reservation.id, nextStatus)
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                          >
                            <span>{nextLabel}</span>
                            <ArrowRight size={13} />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onViewDetails(reservation)}
                          aria-label={`View details for ${reservation.bookingCode} (${reservation.fullName})`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] hover:border-[#D99A32] hover:bg-white px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                        >
                          <Eye size={14} />
                          <span>Details</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Card View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
        {reservations.map((reservation) => {
          const nextStatus = PRIMARY_NEXT_STATUS[reservation.status];
          const nextLabel = PRIMARY_ACTION_LABEL[reservation.status];

          return (
            <article
              key={reservation.id}
              className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#241811] truncate">
                      {reservation.fullName}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/25 text-[11px] font-semibold text-[#241811]/80 tabular-nums">
                      {reservation.bookingCode}
                    </span>
                  </div>
                  <p className="text-xs text-[#A3937D] mt-0.5 tabular-nums">
                    {reservation.phone}
                  </p>
                </div>

                <ReservationStatusBadge status={reservation.status} />
              </div>

              <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#F5F0E5]/75 border border-[#A3937D]/20 p-3 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Clock3 size={14} className="text-[#D99A32] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                      Date &amp; Time
                    </p>
                    <p className="font-semibold text-[#241811] truncate tabular-nums">
                      {formatReservationDate(reservation.date)} ·{" "}
                      {formatReservationTime(reservation.time)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 min-w-0">
                  <Users size={14} className="text-[#D99A32] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                      Party &amp; Occasion
                    </p>
                    <p className="font-semibold text-[#241811] truncate tabular-nums">
                      {reservation.guests}{" "}
                      {reservation.guests === 1 ? "guest" : "guests"} ·{" "}
                      {reservation.occasion || "Standard"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#A3937D]">
                    Table
                  </span>
                  <TableSelector
                    reservation={reservation}
                    onAssignTable={onAssignTable}
                  />
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  {nextStatus && nextLabel && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateStatus(reservation.id, nextStatus)
                      }
                      className="inline-flex items-center gap-1 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                    >
                      <span>{nextLabel}</span>
                      <ArrowRight size={13} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onViewDetails(reservation)}
                    aria-label={`View details for ${reservation.bookingCode}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] hover:border-[#D99A32] hover:bg-white px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                  >
                    <Eye size={14} />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default ReservationsListTable;
