import type { OrderStatus } from "./order";

export type AnalyticsTimeframe = "7D" | "30D" | "90D";

export interface DailyPerformancePoint {
  date: string; // YYYY-MM-DD
  label: string; // Short axis label e.g. "21 Nov"
  revenue: number;
  totalOrders: number;
  completedOrders: number;
}

export interface PeriodKpiSummary {
  totalRevenue: number;
  totalOrders: number;
  completedOrders: number;
  averageOrderValue: number;
}

export interface PeakPeriodMetric {
  window: string;
  shortLabel: string;
  orders: number;
  sharePercent: number;
}

export interface CategoryRevenueMetric {
  category: string;
  revenue: number;
  unitsSold: number;
  sharePercent: number;
}

export interface OrderStatusMetric {
  status: OrderStatus;
  count: number;
  sharePercent: number;
}

export interface DishPerformanceMetric {
  rank: number;
  dishId: number;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  available: boolean;
}

export interface PantryHealthSnapshot {
  totalIngredients: number;
  lowCount: number;
  criticalCount: number;
  outOfStockCount: number;
  totalAlerts: number;
  stockValuation: number;
}

export interface ReservationDemandSnapshot {
  totalBookings: number;
  totalCovers: number;
  activeCovers: number;
  pendingConfirmations: number;
  popularOccasions: { occasion: string; count: number }[];
}

export interface TeamCoverageSnapshot {
  totalEmployees: number;
  onDutyCount: number;
  scheduledCount: number;
  unavailableCount: number;
  departments: { department: string; count: number }[];
}
