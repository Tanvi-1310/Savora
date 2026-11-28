export type InventoryStatus =
  | "In Stock"
  | "Low"
  | "Critical"
  | "Out of Stock";

export type InventoryUnit = "kg" | "g" | "L" | "ml" | "pcs";

export interface InventoryItem {
  id: number;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  unit: InventoryUnit;
  minThreshold: number;
  unitCost: number;
  supplier: string;
  supplierContact: string;
  lastRestocked: string; // YYYY-MM-DD
  notes?: string;
}

export interface StockAdjustmentEntry {
  id: number;
  itemId: number;
  itemName: string;
  delta: number;
  previousQty: number;
  newQty: number;
  unit: InventoryUnit;
  reason: string;
  timestamp: string;
}

export const INVENTORY_STATUS_LIST: InventoryStatus[] = [
  "In Stock",
  "Low",
  "Critical",
  "Out of Stock",
];

export const INVENTORY_UNITS: InventoryUnit[] = ["kg", "g", "L", "ml", "pcs"];

export const INVENTORY_CATEGORIES: string[] = [
  "Dairy",
  "Produce",
  "Oils & Pantry",
  "Dry Goods",
  "Spices & Herbs",
  "Beverages",
];

/**
 * Derive inventory status strictly from numeric quantity and minimum threshold.
 * Safely guards against zero, negative, or non-finite thresholds.
 */
export function deriveInventoryStatus(
  quantity: number,
  minThreshold: number
): InventoryStatus {
  const safeQty = Number.isFinite(quantity) ? Math.max(0, quantity) : 0;
  const safeThreshold = Number.isFinite(minThreshold)
    ? Math.max(0, minThreshold)
    : 0;

  if (safeQty <= 0) {
    return "Out of Stock";
  }

  if (safeThreshold <= 0) {
    return "In Stock";
  }

  if (safeQty <= safeThreshold * 0.5) {
    return "Critical";
  }

  if (safeQty <= safeThreshold) {
    return "Low";
  }

  return "In Stock";
}

/**
 * Returns exact stock percentage relative to the minimum threshold for sorting.
 * Handles zero thresholds without division-by-zero errors.
 */
export function getStockPercentageForSort(
  quantity: number,
  minThreshold: number
): number {
  const safeQty = Number.isFinite(quantity) ? Math.max(0, quantity) : 0;
  const safeThreshold = Number.isFinite(minThreshold)
    ? Math.max(0, minThreshold)
    : 0;

  if (safeQty <= 0) return 0;
  if (safeThreshold <= 0) return Number.MAX_SAFE_INTEGER;

  return (safeQty / safeThreshold) * 100;
}

/**
 * Returns a 0-100 progress bar percentage representing fill toward reorder level.
 */
export function getStockIndicatorPercent(
  quantity: number,
  minThreshold: number
): number {
  const safeQty = Number.isFinite(quantity) ? Math.max(0, quantity) : 0;
  const safeThreshold = Number.isFinite(minThreshold)
    ? Math.max(0, minThreshold)
    : 0;

  if (safeQty <= 0) return 0;
  if (safeThreshold <= 0) return 100;

  return Math.min(100, Math.round((safeQty / safeThreshold) * 100));
}

export function roundStockNumber(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * 100) / 100;
}

export function formatQuantity(quantity: number, unit: InventoryUnit): string {
  const formatted = Number.isInteger(quantity)
    ? String(quantity)
    : String(roundStockNumber(quantity));
  return `${formatted} ${unit}`;
}

export function getLocalDateString(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatRestockedDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;

  const parsed = new Date(year, month - 1, day);
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
