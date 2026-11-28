import type { Dish } from "./menu";
import type { OrderItem, OrderStatus } from "./order";

export type CustomerOrderType = "Dine-In" | "Takeaway";

export type DemoPaymentMethod =
  | "Pay at Counter / Table (Demo)"
  | "Demo UPI"
  | "Demo Card";

export const DEMO_GST_RATE = 0.05;

export const DEMO_PAYMENT_METHODS: DemoPaymentMethod[] = [
  "Pay at Counter / Table (Demo)",
  "Demo UPI",
  "Demo Card",
];

export const CUSTOMER_TABLE_OPTIONS: string[] = Array.from(
  { length: 12 },
  (_, index) => `T${index + 1}`
);

export interface CustomerOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderType: CustomerOrderType;
  tableNumber?: string;
  items: OrderItem[];
  subtotal: number;
  gstEstimate: number;
  total: number;
  paymentMethod: DemoPaymentMethod;
  status: OrderStatus;
  kitchenInstructions?: string;
  createdAt: string; // ISO 8601 timestamp
  isSample: boolean;
}

export interface PlaceDemoOrderInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderType: CustomerOrderType;
  tableNumber?: string;
  items: { dish: Dish; quantity: number }[];
  paymentMethod: DemoPaymentMethod;
  kitchenInstructions?: string;
}

export function calculateCustomerOrderTotals(subtotal: number): {
  subtotal: number;
  gstEstimate: number;
  total: number;
} {
  const safeSubtotal =
    Number.isFinite(subtotal) && subtotal > 0 ? Math.round(subtotal) : 0;
  const gstEstimate = Math.round(safeSubtotal * DEMO_GST_RATE);
  return {
    subtotal: safeSubtotal,
    gstEstimate,
    total: safeSubtotal + gstEstimate,
  };
}

export function formatCustomerOrderDateTime(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
