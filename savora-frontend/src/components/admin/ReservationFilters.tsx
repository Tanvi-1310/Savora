import {
  ArrowUpDown,
  Calendar,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  RESERVATION_STATUS_LIST,
  type ReservationStatus,
} from "../../types/reservation";

export type ReservationStatusFilter = "All" | ReservationStatus;
export type ReservationDateFilter = "today" | "upcoming" | "all";
export type ReservationSortOption =
  | "earliest"
  | "latest"
  | "party-desc"
  | "party-asc";

interface ReservationFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatus: ReservationStatusFilter;
  onStatusChange: (status: ReservationStatusFilter) => void;
  statusCounts: Record<ReservationStatusFilter, number>;
  dateFilter: ReservationDateFilter;
  onDateFilterChange: (filter: ReservationDateFilter) => void;
  sortBy: ReservationSortOption;
  onSortChange: (sort: ReservationSortOption) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const statusTabs: ReservationStatusFilter[] = [
  "All",
  ...RESERVATION_STATUS_LIST,
];

const dateFilterOptions: { label: string; value: ReservationDateFilter }[] = [
  { label: "Today", value: "today" },
  { label: "Upcoming", value: "upcoming" },
  { label: "All", value: "all" },
];

function ReservationFilters({
  search,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  statusCounts,
  dateFilter,
  onDateFilterChange,
  sortBy,
  onSortChange,
  resultCount,
  hasActiveFilters,
  onResetFilters,
}: ReservationFiltersProps) {
  return (
    <section
      aria-label="Filter and search reservations"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-4"
    >
      {/* Status Tabs & Date Scope */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Reservation status filter"
          className="flex items-center gap-2 overflow-x-auto pb-1 xl:pb-0 sm:flex-wrap"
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

        {/* Date Filter Control */}
        <div
          role="group"
          aria-label="Reservation date scope"
          className="inline-flex items-center gap-1 self-start xl:self-auto rounded-xl bg-[#F5F0E5] border border-[#A3937D]/30 p-1 shrink-0"
        >
          <span className="pl-2 pr-1 text-[#A3937D]" aria-hidden="true">
            <Calendar size={14} />
          </span>
          {dateFilterOptions.map((option) => {
            const isActive = dateFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onDateFilterChange(option.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#241811] text-[#F5F0E5] shadow-xs"
                    : "text-[#241811]/75 hover:text-[#241811] hover:bg-white/60"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search, Sort & Reset Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-[#A3937D]/20">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by guest name, phone, booking code, or table..."
            aria-label="Search reservations by guest name, phone, booking code, or table"
            className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 pl-10 pr-9 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all"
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
          <div className="relative flex-1 sm:flex-none">
            <ArrowUpDown
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
            />
            <label htmlFor="admin-reservations-sort" className="sr-only">
              Sort reservations
            </label>
            <select
              id="admin-reservations-sort"
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as ReservationSortOption)
              }
              className="w-full sm:w-auto appearance-none rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 pl-8 pr-8 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
            >
              <option value="earliest">Sort: Earliest Time</option>
              <option value="latest">Sort: Latest Time</option>
              <option value="party-desc">Party Size: High to Low</option>
              <option value="party-asc">Party Size: Low to High</option>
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
            {resultCount} {resultCount === 1 ? "booking" : "bookings"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default ReservationFilters;
