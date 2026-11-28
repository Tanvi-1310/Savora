import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Plus,
  Users,
} from "lucide-react";

import DashboardCard from "../../components/admin/DashboardCard";
import ReservationFilters, {
  type ReservationDateFilter,
  type ReservationSortOption,
  type ReservationStatusFilter,
} from "../../components/admin/ReservationFilters";
import ReservationsListTable from "../../components/admin/ReservationsListTable";
import ReservationDetailsModal from "../../components/admin/ReservationDetailsModal";
import AddReservationModal, {
  type NewReservationPayload,
} from "../../components/admin/AddReservationModal";
import { initialAdminReservations } from "../../data/reservations";
import {
  canTransitionReservationStatus,
  getLocalDateString,
  type Reservation,
  type ReservationStatus,
} from "../../types/reservation";

function generateUniqueBookingCode(existing: Reservation[]): string {
  const existingCodes = new Set(existing.map((r) => r.bookingCode));
  let maxNumber = existing.reduce((max, r) => {
    const match = /^RSV-(\d+)$/.exec(r.bookingCode);
    if (!match) return max;
    const parsed = Number(match[1]);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 1040);

  do {
    maxNumber += 1;
  } while (existingCodes.has(`RSV-${maxNumber}`));

  return `RSV-${maxNumber}`;
}

function Reservations() {
  const [reservations, setReservations] = useState<Reservation[]>(
    initialAdminReservations
  );
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<ReservationStatusFilter>("All");
  const [dateFilter, setDateFilter] = useState<ReservationDateFilter>("all");
  const [sortBy, setSortBy] = useState<ReservationSortOption>("earliest");
  const [selectedReservationId, setSelectedReservationId] = useState<
    number | null
  >(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const todayDate = getLocalDateString(0);

  const selectedReservation = useMemo(
    () => reservations.find((item) => item.id === selectedReservationId) ?? null,
    [reservations, selectedReservationId]
  );

  // KPI metrics calculated directly from session reservation state
  const kpis = useMemo(() => {
    let awaitingConfirmation = 0;
    let confirmedBookings = 0;
    let seatedCount = 0;
    let expectedCovers = 0;
    let activeCoverBookings = 0;

    for (const item of reservations) {
      if (item.status === "Pending") {
        awaitingConfirmation += 1;
        expectedCovers += item.guests;
        activeCoverBookings += 1;
      } else if (item.status === "Confirmed") {
        confirmedBookings += 1;
        expectedCovers += item.guests;
        activeCoverBookings += 1;
      } else if (item.status === "Seated") {
        seatedCount += 1;
        expectedCovers += item.guests;
        activeCoverBookings += 1;
      }
    }

    return {
      totalReservations: reservations.length,
      awaitingConfirmation,
      confirmedBookings,
      seatedCount,
      expectedCovers,
      activeCoverBookings,
    };
  }, [reservations]);

  // Apply date scope before computing status tab counts so badge counts stay accurate
  const dateScopedReservations = useMemo(() => {
    if (dateFilter === "today") {
      return reservations.filter((item) => item.date === todayDate);
    }
    if (dateFilter === "upcoming") {
      return reservations.filter((item) => item.date > todayDate);
    }
    return reservations;
  }, [reservations, dateFilter, todayDate]);

  const statusCounts = useMemo(() => {
    const counts: Record<ReservationStatusFilter, number> = {
      All: dateScopedReservations.length,
      Pending: 0,
      Confirmed: 0,
      Seated: 0,
      Completed: 0,
      Cancelled: 0,
      "No-Show": 0,
    };

    for (const item of dateScopedReservations) {
      counts[item.status] += 1;
    }

    return counts;
  }, [dateScopedReservations]);

  const filteredReservations = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matched = dateScopedReservations.filter((item) => {
      const matchesStatus =
        selectedStatus === "All" || item.status === selectedStatus;

      const matchesSearch =
        !query ||
        item.fullName.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.bookingCode.toLowerCase().includes(query) ||
        (item.table ? item.table.toLowerCase().includes(query) : "unassigned".includes(query));

      return matchesStatus && matchesSearch;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case "latest":
        sorted.sort((a, b) =>
          `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)
        );
        break;
      case "party-desc":
        sorted.sort(
          (a, b) =>
            b.guests - a.guests ||
            `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
        );
        break;
      case "party-asc":
        sorted.sort(
          (a, b) =>
            a.guests - b.guests ||
            `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
        );
        break;
      case "earliest":
      default:
        sorted.sort((a, b) =>
          `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
        );
        break;
    }

    return sorted;
  }, [dateScopedReservations, search, selectedStatus, sortBy]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    selectedStatus !== "All" ||
    dateFilter !== "all" ||
    sortBy !== "earliest";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedStatus("All");
    setDateFilter("all");
    setSortBy("earliest");
  };

  const handleUpdateStatus = (
    reservationId: number,
    nextStatus: ReservationStatus
  ) => {
    setReservations((prev) =>
      prev.map((item) => {
        if (item.id !== reservationId) return item;
        if (!canTransitionReservationStatus(item.status, nextStatus)) {
          return item;
        }
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleAssignTable = (reservationId: number, table: string | null) => {
    setReservations((prev) =>
      prev.map((item) =>
        item.id === reservationId ? { ...item, table } : item
      )
    );
  };

  const handleUpdateNotes = (reservationId: number, notes: string) => {
    setReservations((prev) =>
      prev.map((item) =>
        item.id === reservationId ? { ...item, notes } : item
      )
    );
  };

  const handleAddReservation = (payload: NewReservationPayload) => {
    setReservations((prev) => {
      const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const bookingCode = generateUniqueBookingCode(prev);
      const created: Reservation = {
        ...payload,
        id: nextId,
        bookingCode,
        status: "Pending",
      };
      return [created, ...prev];
    });
    setAddModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Editorial Page Overview Strip */}
      <section
        aria-label="Reservations overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
            SAVORA / GUEST MANAGEMENT
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-serif text-3xl sm:text-[2rem] font-semibold text-[#241811] leading-none">
              Reservations.
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D99A32]">
              THE ART OF HOSTING
            </span>
          </div>
          <p className="font-sans text-xs text-[#241811]/65 mt-2">
            Manage guest bookings, table assignments, and seating progression
            using session sample data.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-4 py-2.5 text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
        >
          <Plus size={16} />
          <span>New Reservation</span>
        </button>
      </section>

      {/* KPI Summary Cards */}
      <section
        aria-label="Reservation summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
      >
        <DashboardCard
          title="Total Reservations"
          value={kpis.totalReservations}
          subtitle="Sample session bookings"
          accent="espresso"
          icon={<CalendarCheck size={18} />}
        />

        <DashboardCard
          title="Awaiting Confirmation"
          value={kpis.awaitingConfirmation}
          subtitle="Pending host review"
          accent="saffron"
          icon={<Clock3 size={18} />}
        />

        <DashboardCard
          title="Confirmed Bookings"
          value={kpis.confirmedBookings}
          subtitle={`${kpis.seatedCount} currently seated`}
          accent="sage"
          icon={<CheckCircle2 size={18} />}
        />

        <DashboardCard
          title="Expected Covers"
          value={kpis.expectedCovers}
          subtitle={`Across ${kpis.activeCoverBookings} active bookings`}
          accent="taupe"
          icon={<Users size={18} />}
        />
      </section>

      {/* Filters, Search & Sort */}
      <ReservationFilters
        search={search}
        onSearchChange={setSearch}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
        dateFilter={dateFilter}
        onDateFilterChange={setDateFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filteredReservations.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Reservations Desktop Table & Mobile Cards */}
      <ReservationsListTable
        reservations={filteredReservations}
        onViewDetails={(item) => setSelectedReservationId(item.id)}
        onUpdateStatus={handleUpdateStatus}
        onAssignTable={handleAssignTable}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
        onAddReservation={() => setAddModalOpen(true)}
      />

      {/* Reservation Details Modal */}
      <ReservationDetailsModal
        reservation={selectedReservation}
        onClose={() => setSelectedReservationId(null)}
        onUpdateStatus={handleUpdateStatus}
        onAssignTable={handleAssignTable}
        onUpdateNotes={handleUpdateNotes}
      />

      {/* Add Reservation Modal */}
      <AddReservationModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={handleAddReservation}
      />
    </div>
  );
}

export default Reservations;
