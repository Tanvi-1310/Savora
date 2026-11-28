import { useMemo, useState } from "react";
import { IndianRupee, ShoppingBag, TrendingUp, Users } from "lucide-react";

import DashboardCard from "../../components/admin/DashboardCard";
import AnalyticsFilters from "../../components/admin/AnalyticsFilters";
import RevenueTrendChart from "../../components/admin/RevenueTrendChart";
import PeakHoursChart from "../../components/admin/PeakHoursChart";
import CategoryAndStatusCharts from "../../components/admin/CategoryAndStatusCharts";
import TopDishesTable from "../../components/admin/TopDishesTable";
import OperationalInsights from "../../components/admin/OperationalInsights";
import {
  calculatePeriodKpis,
  getBestSellingDishes,
  getCategoryRevenue,
  getHistoricalSeries,
  getOrdersStatusBreakdown,
  getPantryHealthSnapshot,
  getReservationDemandSnapshot,
  getSimulatedPeakPeriods,
  getTeamCoverageSnapshot,
} from "../../data/analytics";
import type { AnalyticsTimeframe } from "../../types/analytics";

function Analytics() {
  const [timeframe, setTimeframe] = useState<AnalyticsTimeframe>("7D");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Timeframe-driven simulated historical performance & KPIs
  const historicalSeries = useMemo(
    () => getHistoricalSeries(timeframe),
    [timeframe]
  );

  const periodKpis = useMemo(
    () => calculatePeriodKpis(historicalSeries),
    [historicalSeries]
  );

  const peakPeriods = useMemo(
    () => getSimulatedPeakPeriods(periodKpis.totalOrders),
    [periodKpis.totalOrders]
  );

  // Category-filtered sample order item metrics (isolated from period totals)
  const categoryRevenue = useMemo(
    () => getCategoryRevenue(selectedCategory),
    [selectedCategory]
  );

  const bestSellingDishes = useMemo(
    () => getBestSellingDishes(selectedCategory),
    [selectedCategory]
  );

  // Static sample seed snapshots across modules
  const ordersStatus = useMemo(() => getOrdersStatusBreakdown(), []);
  const pantryHealth = useMemo(() => getPantryHealthSnapshot(), []);
  const reservationDemand = useMemo(() => getReservationDemandSnapshot(), []);
  const teamCoverage = useMemo(() => getTeamCoverageSnapshot(), []);

  const hasActiveFilters = timeframe !== "7D" || selectedCategory !== "All";

  const handleResetFilters = () => {
    setTimeframe("7D");
    setSelectedCategory("All");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Editorial Analytics Header */}
      <section
        aria-label="Analytics overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
            SAVORA / PERFORMANCE &amp; INSIGHTS
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-serif text-3xl sm:text-[2rem] font-semibold text-[#241811] leading-none">
              Analytics.
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D99A32]">
              THE ART OF INSIGHT
            </span>
          </div>
          <p className="font-sans text-xs text-[#241811]/65 mt-2">
            Explore simulated revenue trajectories, dish sales from sample
            orders, and operational seed snapshots.
          </p>
        </div>

        <span className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/35 px-3.5 py-2 text-xs font-semibold text-[#241811]/80 whitespace-nowrap shrink-0">
          <span
            className="w-2 h-2 rounded-full bg-[#D99A32]"
            aria-hidden="true"
          />
          <span>Demo Analytics Data</span>
        </span>
      </section>

      {/* KPI Summary Cards */}
      <section
        aria-label="Analytics key metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
      >
        <DashboardCard
          title="Total Revenue"
          value={`₹${periodKpis.totalRevenue.toLocaleString("en-IN")}`}
          subtitle={`${timeframe} simulated daily series`}
          accent="espresso"
          icon={<IndianRupee size={18} />}
        />

        <DashboardCard
          title="Total Orders"
          value={periodKpis.totalOrders.toLocaleString("en-IN")}
          subtitle={`${periodKpis.completedOrders.toLocaleString("en-IN")} completed (${timeframe})`}
          accent="saffron"
          icon={<ShoppingBag size={18} />}
        />

        <DashboardCard
          title="Average Order Value"
          value={`₹${periodKpis.averageOrderValue.toLocaleString("en-IN")}`}
          subtitle={`Per completed order (${timeframe})`}
          accent="taupe"
          icon={<TrendingUp size={18} />}
        />

        <DashboardCard
          title="Guest Covers"
          value={reservationDemand.activeCovers}
          subtitle={`Reservation snapshot · ${reservationDemand.totalCovers} total`}
          accent="sage"
          icon={<Users size={18} />}
        />
      </section>

      {/* Timeframe & Menu Category Filters */}
      <AnalyticsFilters
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Primary Trends & Peak Windows */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-7 min-w-0">
          <RevenueTrendChart data={historicalSeries} timeframe={timeframe} />
        </div>

        <div className="xl:col-span-5 min-w-0">
          <PeakHoursChart data={peakPeriods} timeframe={timeframe} />
        </div>
      </div>

      {/* Category Revenue & Order Status Breakdown */}
      <CategoryAndStatusCharts
        categoryRevenue={categoryRevenue}
        selectedCategory={selectedCategory}
        onResetCategory={() => setSelectedCategory("All")}
        totalSampleOrders={ordersStatus.totalSampleOrders}
        orderStatuses={ordersStatus.statuses}
      />

      {/* Best-Selling Dishes */}
      <TopDishesTable
        dishes={bestSellingDishes}
        selectedCategory={selectedCategory}
        onResetCategory={() => setSelectedCategory("All")}
      />

      {/* Cross-Module Operational Insights */}
      <OperationalInsights
        pantryHealth={pantryHealth}
        reservationDemand={reservationDemand}
        teamCoverage={teamCoverage}
      />
    </div>
  );
}

export default Analytics;
