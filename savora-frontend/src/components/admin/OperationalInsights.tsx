import { CalendarCheck, Package, Users } from "lucide-react";

import type {
  PantryHealthSnapshot,
  ReservationDemandSnapshot,
  TeamCoverageSnapshot,
} from "../../types/analytics";

interface OperationalInsightsProps {
  pantryHealth: PantryHealthSnapshot;
  reservationDemand: ReservationDemandSnapshot;
  teamCoverage: TeamCoverageSnapshot;
}

function OperationalInsights({
  pantryHealth,
  reservationDemand,
  teamCoverage,
}: OperationalInsightsProps) {
  return (
    <section aria-label="Sample operational insights" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Cross-Module Sample Snapshots
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-0.5">
            Operational Insights
          </h3>
        </div>
        <p className="text-xs text-[#A3937D]">
          Derived from static seed data across Inventory, Reservations, and
          Employees
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Kitchen & Pantry Health */}
        <article className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Sample Inventory
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#241811] mt-0.5">
                Kitchen &amp; Pantry Health
              </h4>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#D99A32]/15 border border-[#D99A32]/30 text-[#D99A32] flex items-center justify-center shrink-0">
              <Package size={17} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                Ingredients
              </span>
              <span className="text-lg font-bold text-[#241811] tabular-nums mt-0.5 block">
                {pantryHealth.totalIngredients}
              </span>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                Stock Valuation
              </span>
              <span className="text-lg font-bold text-[#241811] tabular-nums mt-0.5 block">
                ₹{pantryHealth.stockValuation.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs pt-1 border-t border-[#A3937D]/15">
            <div className="flex items-center justify-between">
              <span className="text-[#241811]/75">Total Alert Items</span>
              <span className="font-semibold text-[#241811] tabular-nums">
                {pantryHealth.totalAlerts}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-full bg-[#D99A32]/15 border border-[#D99A32]/40 text-[#241811] font-semibold tabular-nums">
                {pantryHealth.lowCount} Low
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#241811] text-[#D99A32] font-semibold tabular-nums">
                {pantryHealth.criticalCount} Critical
              </span>
              <span className="px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 font-semibold tabular-nums">
                {pantryHealth.outOfStockCount} Out of Stock
              </span>
            </div>
          </div>
        </article>

        {/* Reservation Demand */}
        <article className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Sample Reservations
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#241811] mt-0.5">
                Reservation Demand
              </h4>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#A5A68C]/20 border border-[#A5A68C]/40 text-[#241811] flex items-center justify-center shrink-0">
              <CalendarCheck size={17} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-[#A3937D]">
                Bookings
              </span>
              <span className="text-lg font-bold text-[#241811] tabular-nums mt-0.5 block">
                {reservationDemand.totalBookings}
              </span>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-[#A3937D]">
                Active Covers
              </span>
              <span className="text-lg font-bold text-[#241811] tabular-nums mt-0.5 block">
                {reservationDemand.activeCovers}
              </span>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-[#A3937D]">
                Pending
              </span>
              <span className="text-lg font-bold text-[#D99A32] tabular-nums mt-0.5 block">
                {reservationDemand.pendingConfirmations}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs pt-1 border-t border-[#A3937D]/15">
            <p className="text-[#241811]/75 font-medium">Popular Occasions</p>
            <div className="flex flex-wrap gap-2">
              {reservationDemand.popularOccasions.map((item) => (
                <span
                  key={item.occasion}
                  className="px-2.5 py-1 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/25 text-[#241811] font-medium tabular-nums"
                >
                  {item.occasion} ({item.count})
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Team Coverage */}
        <article className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Sample Staff Roster
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#241811] mt-0.5">
                Team Coverage
              </h4>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#241811] text-[#F5F0E5] flex items-center justify-center shrink-0">
              <Users size={17} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-[#A3937D]">
                Total Staff
              </span>
              <span className="text-lg font-bold text-[#241811] tabular-nums mt-0.5 block">
                {teamCoverage.totalEmployees}
              </span>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-[#A3937D]">
                On Duty
              </span>
              <span className="text-lg font-bold text-[#241811] tabular-nums mt-0.5 block">
                {teamCoverage.onDutyCount}
              </span>
            </div>

            <div className="rounded-xl bg-[#F5F0E5] border border-[#A3937D]/20 p-3">
              <span className="block text-[10px] uppercase tracking-[0.1em] text-[#A3937D]">
                Scheduled
              </span>
              <span className="text-lg font-bold text-[#D99A32] tabular-nums mt-0.5 block">
                {teamCoverage.scheduledCount}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs pt-1 border-t border-[#A3937D]/15">
            <p className="text-[#241811]/75 font-medium">
              Department Distribution
            </p>
            <div className="flex flex-wrap gap-1.5">
              {teamCoverage.departments.map((dept) => (
                <span
                  key={dept.department}
                  className="px-2.5 py-1 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/25 text-[#241811] font-medium tabular-nums"
                >
                  {dept.department}: {dept.count}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default OperationalInsights;
