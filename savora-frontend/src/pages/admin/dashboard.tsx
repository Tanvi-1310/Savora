import { Link } from "react-router-dom";
import { CalendarCheck, ShoppingBag, UtensilsCrossed } from "lucide-react";

import StatsGrid from "../../components/admin/Statsgrid";
import RevenueChart from "../../components/admin/RevenueChart";
import RecentOrders from "../../components/admin/RecentOrders";
import LowStock from "../../components/admin/LowStock";
import ReservationTable from "../../components/admin/ReservationTable";

function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Overview Strip */}
      <section
        aria-label="Service overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#241811] leading-tight">
            Today&apos;s Service Snapshot
          </h2>
          <p className="font-sans text-sm text-[#241811]/70 mt-1">
            Here&apos;s an overview of your restaurant&apos;s performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/admin/menu"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/35 px-3.5 py-2 text-xs font-semibold text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors whitespace-nowrap"
          >
            <UtensilsCrossed size={14} className="text-[#D99A32]" />
            <span>Menu</span>
          </Link>

          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/35 px-3.5 py-2 text-xs font-semibold text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors whitespace-nowrap"
          >
            <ShoppingBag size={14} className="text-[#D99A32]" />
            <span>Orders</span>
          </Link>

          <Link
            to="/admin/reservations"
            className="inline-flex items-center gap-2 rounded-xl bg-[#241811] px-4 py-2 text-xs font-semibold text-[#F5F0E5] hover:bg-[#D99A32] hover:text-[#241811] transition-colors whitespace-nowrap"
          >
            <CalendarCheck size={14} />
            <span>Reservations</span>
          </Link>
        </div>
      </section>

      {/* Row 1: KPI Cards */}
      <StatsGrid />

      {/* Row 2: Revenue Analytics & Recent Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 min-w-0">
          <RevenueChart />
        </div>

        <div className="xl:col-span-5 min-w-0">
          <RecentOrders />
        </div>
      </div>

      {/* Row 3: Inventory Alerts & Reservations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="min-w-0">
          <LowStock />
        </div>

        <div className="min-w-0">
          <ReservationTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
