export type OrderStatus =
  | "Pending"
  | "Preparing"
  | "Ready"
  | "Served"
  | "Cancelled";

export interface OrderItem {
  dishId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  customer: string;
  table: string;
  status: OrderStatus;
  amount: number;
  orderTime: string;
  sequence: number;
  items: OrderItem[];
  specialNotes?: string;
}

export const ORDER_STATUS_LIST: OrderStatus[] = [
  "Pending",
  "Preparing",
  "Ready",
  "Served",
  "Cancelled",
];

export const NEXT_ORDER_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  Pending: "Preparing",
  Preparing: "Ready",
  Ready: "Served",
};

export const NEXT_STATUS_ACTION_LABEL: Partial<Record<OrderStatus, string>> = {
  Pending: "Start Preparing",
  Preparing: "Mark Ready",
  Ready: "Mark Served",
};

export function canTransitionOrderStatus(
  from: OrderStatus,
  to: OrderStatus
): boolean {
  if (from === "Served" || from === "Cancelled") {
    return false;
  }
  if (to === "Cancelled") {
    return true;
  }
  return NEXT_ORDER_STATUS[from] === to;
}
