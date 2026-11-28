import { initialAdminOrders } from "./orders";
import { menuItems } from "./menu";
import { initialAdminReservations } from "./reservations";
import { initialInventoryItems } from "./inventoryItems";
import { initialEmployees } from "./employees";
import { ORDER_STATUS_LIST } from "../types/order";
import { deriveInventoryStatus } from "../types/inventory";
import { EMPLOYEE_DEPARTMENTS } from "../types/employee";
import type {
  AnalyticsTimeframe,
  CategoryRevenueMetric,
  DailyPerformancePoint,
  DishPerformanceMetric,
  OrderStatusMetric,
  PantryHealthSnapshot,
  PeakPeriodMetric,
  PeriodKpiSummary,
  ReservationDemandSnapshot,
  TeamCoverageSnapshot,
} from "../types/analytics";

export const ANALYTICS_TIMEFRAMES: {
  value: AnalyticsTimeframe;
  label: string;
  fullLabel: string;
}[] = [
  { value: "7D", label: "7D", fullLabel: "Last 7 Days" },
  { value: "30D", label: "30D", fullLabel: "Last 30 Days" },
  { value: "90D", label: "90D", fullLabel: "Last 90 Days" },
];

export const ANALYTICS_CATEGORY_OPTIONS: string[] = [
  "All",
  "Main Course",
  "Starters",
  "Rice",
  "Breakfast",
  "Desserts",
  "Beverages",
];

/**
 * Generates a coherent 90-day simulated daily performance dataset anchored to today.
 * 7D and 30D views slice from the tail of this same 90-day series so KPIs and charts
 * remain internally consistent across timeframe changes.
 */
function buildSimulatedNinetyDaySeries(): DailyPerformancePoint[] {
  const days = 90;
  const records: DailyPerformancePoint[] = [];
  const baseDate = new Date();
  baseDate.setHours(0, 0, 0, 0);

  // Day-of-week demand weights (Sun=0 .. Sat=6)
  const weekdayWeights = [1.28, 0.78, 0.85, 0.92, 1.08, 1.24, 1.38];

  for (let offset = -(days - 1); offset <= 0; offset += 1) {
    const dayDate = new Date(baseDate);
    dayDate.setDate(baseDate.getDate() + offset);

    const year = dayDate.getFullYear();
    const month = String(dayDate.getMonth() + 1).padStart(2, "0");
    const day = String(dayDate.getDate()).padStart(2, "0");
    const isoDate = `${year}-${month}-${day}`;

    const label = dayDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });

    const dayIndex = offset + (days - 1);
    const weekdayFactor = weekdayWeights[dayDate.getDay()] ?? 1;
    const gradualGrowth = 0.92 + (dayIndex / (days - 1)) * 0.16;
    const wave = ((dayIndex * 7 + dayDate.getDate() * 3) % 11) - 5; // deterministic -5..+5

    const completedOrders = Math.max(
      24,
      Math.round(38 * weekdayFactor * gradualGrowth + wave)
    );
    const cancelledBuffer = (dayIndex % 4 === 0 ? 3 : 2);
    const totalOrders = completedOrders + cancelledBuffer;

    // Realistic INR ticket range (~₹560–₹645 per completed table order)
    const ticketAverage = 575 + ((dayIndex * 13) % 65);
    const revenue = Math.round((completedOrders * ticketAverage) / 10) * 10;

    records.push({
      date: isoDate,
      label,
      revenue,
      totalOrders,
      completedOrders,
    });
  }

  return records;
}

const simulatedNinetyDaySeries: DailyPerformancePoint[] =
  buildSimulatedNinetyDaySeries();

export function getHistoricalSeries(
  timeframe: AnalyticsTimeframe
): DailyPerformancePoint[] {
  if (timeframe === "7D") return simulatedNinetyDaySeries.slice(-7);
  if (timeframe === "30D") return simulatedNinetyDaySeries.slice(-30);
  return simulatedNinetyDaySeries;
}

export function calculatePeriodKpis(
  series: DailyPerformancePoint[]
): PeriodKpiSummary {
  let totalRevenue = 0;
  let totalOrders = 0;
  let completedOrders = 0;

  for (const day of series) {
    totalRevenue += day.revenue;
    totalOrders += day.totalOrders;
    completedOrders += day.completedOrders;
  }

  const averageOrderValue =
    completedOrders > 0 ? Math.round(totalRevenue / completedOrders) : 0;

  return {
    totalRevenue,
    totalOrders,
    completedOrders,
    averageOrderValue,
  };
}

const PEAK_WINDOW_WEIGHTS: {
  window: string;
  shortLabel: string;
  weight: number;
}[] = [
  { window: "11 AM – 1 PM", shortLabel: "11A–1P", weight: 0.12 },
  { window: "1 PM – 3 PM", shortLabel: "1P–3P", weight: 0.18 },
  { window: "6 PM – 8 PM", shortLabel: "6P–8P", weight: 0.25 },
  { window: "8 PM – 10 PM", shortLabel: "8P–10P", weight: 0.34 },
  { window: "10 PM – 11:30 PM", shortLabel: "10P–11:30", weight: 0.11 },
];

/**
 * Simulated service-window distribution scaled cleanly to match the selected timeframe's totalOrders.
 */
export function getSimulatedPeakPeriods(
  totalOrders: number
): PeakPeriodMetric[] {
  if (totalOrders <= 0) {
    return PEAK_WINDOW_WEIGHTS.map((slot) => ({
      window: slot.window,
      shortLabel: slot.shortLabel,
      orders: 0,
      sharePercent: 0,
    }));
  }

  const counts = PEAK_WINDOW_WEIGHTS.map((slot) =>
    Math.floor(totalOrders * slot.weight)
  );
  const assigned = counts.reduce((sum, val) => sum + val, 0);
  // Assign any rounding remainder to the primary dinner rush bucket (index 3)
  counts[3] += totalOrders - assigned;

  return PEAK_WINDOW_WEIGHTS.map((slot, index) => ({
    window: slot.window,
    shortLabel: slot.shortLabel,
    orders: counts[index],
    sharePercent: Math.round((counts[index] / totalOrders) * 100),
  }));
}

/**
 * Derives dish sales metrics strictly from sample order line items joined with menu items.
 * Excludes cancelled orders and does not fabricate sales for unordered dishes.
 */
export function getBestSellingDishes(
  selectedCategory: string
): DishPerformanceMetric[] {
  const dishMap = new Map(menuItems.map((dish) => [dish.id, dish]));
  const totalsByDishId = new Map<
    number,
    { unitsSold: number; revenue: number; fallbackName: string }
  >();

  for (const order of initialAdminOrders) {
    if (order.status === "Cancelled") continue;

    for (const line of order.items) {
      const prev = totalsByDishId.get(line.dishId);
      if (prev) {
        prev.unitsSold += line.quantity;
        prev.revenue += line.lineTotal;
      } else {
        totalsByDishId.set(line.dishId, {
          unitsSold: line.quantity,
          revenue: line.lineTotal,
          fallbackName: line.name,
        });
      }
    }
  }

  const rows: Omit<DishPerformanceMetric, "rank">[] = [];

  for (const [dishId, stats] of totalsByDishId.entries()) {
    const menuDish = dishMap.get(dishId);
    const category = menuDish?.category ?? "Uncategorized";

    if (selectedCategory !== "All" && category !== selectedCategory) {
      continue;
    }

    rows.push({
      dishId,
      name: menuDish?.name ?? stats.fallbackName,
      category,
      unitsSold: stats.unitsSold,
      revenue: stats.revenue,
      available: menuDish?.available ?? true,
    });
  }

  rows.sort(
    (a, b) =>
      b.unitsSold - a.unitsSold ||
      b.revenue - a.revenue ||
      a.name.localeCompare(b.name)
  );

  return rows.map((row, index) => ({
    rank: index + 1,
    ...row,
  }));
}

/**
 * Derives category revenue strictly from non-cancelled sample order line items.
 */
export function getCategoryRevenue(
  selectedCategory: string
): CategoryRevenueMetric[] {
  const dishMap = new Map(menuItems.map((dish) => [dish.id, dish]));
  const bucket = new Map<string, { revenue: number; unitsSold: number }>();

  for (const order of initialAdminOrders) {
    if (order.status === "Cancelled") continue;

    for (const line of order.items) {
      const category = dishMap.get(line.dishId)?.category ?? "Uncategorized";
      if (selectedCategory !== "All" && category !== selectedCategory) {
        continue;
      }
      const prev = bucket.get(category);
      if (prev) {
        prev.revenue += line.lineTotal;
        prev.unitsSold += line.quantity;
      } else {
        bucket.set(category, {
          revenue: line.lineTotal,
          unitsSold: line.quantity,
        });
      }
    }
  }

  const entries = Array.from(bucket.entries()).sort(
    (a, b) => b[1].revenue - a[1].revenue
  );
  const totalCategoryRevenue = entries.reduce(
    (sum, [, val]) => sum + val.revenue,
    0
  );

  return entries.map(([category, val]) => ({
    category,
    revenue: val.revenue,
    unitsSold: val.unitsSold,
    sharePercent:
      totalCategoryRevenue > 0
        ? Math.round((val.revenue / totalCategoryRevenue) * 100)
        : 0,
  }));
}

/**
 * Derives order status distribution directly from sample orders without fabricating missing statuses.
 */
export function getOrdersStatusBreakdown(): {
  totalSampleOrders: number;
  statuses: OrderStatusMetric[];
} {
  const counts = new Map<string, number>();

  for (const order of initialAdminOrders) {
    counts.set(order.status, (counts.get(order.status) ?? 0) + 1);
  }

  const total = initialAdminOrders.length;
  const statuses: OrderStatusMetric[] = [];

  for (const status of ORDER_STATUS_LIST) {
    const count = counts.get(status) ?? 0;
    if (count > 0) {
      statuses.push({
        status,
        count,
        sharePercent: total > 0 ? Math.round((count / total) * 100) : 0,
      });
    }
  }

  return { totalSampleOrders: total, statuses };
}

/**
 * Operational snapshot 1: Pantry & Inventory Health from sample seed records.
 */
export function getPantryHealthSnapshot(): PantryHealthSnapshot {
  let lowCount = 0;
  let criticalCount = 0;
  let outOfStockCount = 0;
  let stockValuation = 0;

  for (const item of initialInventoryItems) {
    const status = deriveInventoryStatus(item.quantity, item.minThreshold);
    if (status === "Low") lowCount += 1;
    if (status === "Critical") criticalCount += 1;
    if (status === "Out of Stock") outOfStockCount += 1;
    stockValuation += item.quantity * item.unitCost;
  }

  return {
    totalIngredients: initialInventoryItems.length,
    lowCount,
    criticalCount,
    outOfStockCount,
    totalAlerts: lowCount + criticalCount + outOfStockCount,
    stockValuation: Math.round(stockValuation),
  };
}

/**
 * Operational snapshot 2: Reservation Demand & Guest Covers from sample seed records.
 */
export function getReservationDemandSnapshot(): ReservationDemandSnapshot {
  let totalCovers = 0;
  let activeCovers = 0;
  let pendingConfirmations = 0;
  const occasionCounts = new Map<string, number>();

  for (const res of initialAdminReservations) {
    totalCovers += res.guests;

    if (
      res.status === "Pending" ||
      res.status === "Confirmed" ||
      res.status === "Seated"
    ) {
      activeCovers += res.guests;
    }

    if (res.status === "Pending") {
      pendingConfirmations += 1;
    }

    const occasion = res.occasion.trim();
    if (occasion) {
      occasionCounts.set(occasion, (occasionCounts.get(occasion) ?? 0) + 1);
    }
  }

  const popularOccasions = Array.from(occasionCounts.entries())
    .map(([occasion, count]) => ({ occasion, count }))
    .sort((a, b) => b.count - a.count || a.occasion.localeCompare(b.occasion))
    .slice(0, 3);

  return {
    totalBookings: initialAdminReservations.length,
    totalCovers,
    activeCovers,
    pendingConfirmations,
    popularOccasions,
  };
}

/**
 * Operational snapshot 3: Team Coverage from fictional demo roster.
 */
export function getTeamCoverageSnapshot(): TeamCoverageSnapshot {
  let onDutyCount = 0;
  let scheduledCount = 0;
  let unavailableCount = 0;
  const deptCounts = new Map<string, number>();

  for (const emp of initialEmployees) {
    if (emp.status === "On Duty") onDutyCount += 1;
    else if (emp.status === "Scheduled") scheduledCount += 1;
    else unavailableCount += 1;

    deptCounts.set(emp.department, (deptCounts.get(emp.department) ?? 0) + 1);
  }

  const departments = EMPLOYEE_DEPARTMENTS.map((department) => ({
    department,
    count: deptCounts.get(department) ?? 0,
  })).filter((entry) => entry.count > 0);

  return {
    totalEmployees: initialEmployees.length,
    onDutyCount,
    scheduledCount,
    unavailableCount,
    departments,
  };
}
