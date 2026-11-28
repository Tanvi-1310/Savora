import {
  calculateCustomerOrderTotals,
  type CustomerOrder,
} from "../types/customerOrder";
import type { OrderItem } from "../types/order";

function buildSampleCustomerOrder(
  params: Omit<CustomerOrder, "subtotal" | "gstEstimate" | "total" | "isSample">
): CustomerOrder {
  const subtotal = params.items.reduce((sum, item) => sum + item.lineTotal, 0);
  const totals = calculateCustomerOrderTotals(subtotal);

  return {
    ...params,
    ...totals,
    isSample: true,
  };
}

function daysAgoIso(daysAgo: number, hour: number, minute: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

const sampleOrder1Items: OrderItem[] = [
  {
    dishId: 1,
    name: "Paneer Butter Masala",
    quantity: 1,
    unitPrice: 289,
    lineTotal: 289,
  },
  {
    dishId: 10,
    name: "Butter Naan",
    quantity: 2,
    unitPrice: 59,
    lineTotal: 118,
  },
  {
    dishId: 14,
    name: "Mango Lassi",
    quantity: 1,
    unitPrice: 119,
    lineTotal: 119,
  },
];

const sampleOrder2Items: OrderItem[] = [
  {
    dishId: 5,
    name: "Paneer Tikka",
    quantity: 1,
    unitPrice: 249,
    lineTotal: 249,
  },
  {
    dishId: 2,
    name: "Veg Biryani",
    quantity: 1,
    unitPrice: 249,
    lineTotal: 249,
  },
  {
    dishId: 13,
    name: "Gulab Jamun",
    quantity: 2,
    unitPrice: 99,
    lineTotal: 198,
  },
];

const sampleOrder3Items: OrderItem[] = [
  {
    dishId: 9,
    name: "Dal Makhani",
    quantity: 1,
    unitPrice: 229,
    lineTotal: 229,
  },
  {
    dishId: 11,
    name: "Jeera Rice",
    quantity: 1,
    unitPrice: 149,
    lineTotal: 149,
  },
  {
    dishId: 16,
    name: "Masala Chai",
    quantity: 1,
    unitPrice: 69,
    lineTotal: 69,
  },
];

/**
 * Fictional sample historical customer orders for demo display.
 * Distinct from current-session orders placed via checkout (`isSample: false`).
 */
export const initialSampleCustomerOrders: CustomerOrder[] = [
  buildSampleCustomerOrder({
    id: "sample-ord-2041",
    orderNumber: "ORD-2041",
    customerName: "Aarav Kulkarni",
    customerEmail: "aarav.kulkarni@example.com",
    customerPhone: "+91 98201 41200",
    orderType: "Takeaway",
    items: sampleOrder2Items,
    paymentMethod: "Demo Card",
    status: "Ready",
    kitchenInstructions: "Pack chutneys separately for takeaway.",
    createdAt: daysAgoIso(0, 18, 45),
  }),
  buildSampleCustomerOrder({
    id: "sample-ord-2040",
    orderNumber: "ORD-2040",
    customerName: "Aarav Kulkarni",
    customerEmail: "aarav.kulkarni@example.com",
    customerPhone: "+91 98201 41200",
    orderType: "Dine-In",
    tableNumber: "T4",
    items: sampleOrder1Items,
    paymentMethod: "Demo UPI",
    status: "Served",
    kitchenInstructions: "Mild spice level on Paneer Butter Masala.",
    createdAt: daysAgoIso(2, 20, 15),
  }),
  buildSampleCustomerOrder({
    id: "sample-ord-2039",
    orderNumber: "ORD-2039",
    customerName: "Diya Sen",
    customerEmail: "diya.sen@example.com",
    customerPhone: "+91 98114 78210",
    orderType: "Dine-In",
    tableNumber: "T6",
    items: sampleOrder3Items,
    paymentMethod: "Pay at Counter / Table (Demo)",
    status: "Cancelled",
    kitchenInstructions: "Guest rescheduled dining visit.",
    createdAt: daysAgoIso(5, 19, 30),
  }),
];
