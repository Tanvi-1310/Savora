import type { Order, OrderItem, OrderStatus } from "../types/order";

interface RawOrderInput {
  id: string;
  customer: string;
  table: string;
  status: OrderStatus;
  orderTime: string;
  sequence: number;
  items: Omit<OrderItem, "lineTotal">[];
  specialNotes?: string;
}

function buildOrder(raw: RawOrderInput): Order {
  const items: OrderItem[] = raw.items.map((item) => ({
    ...item,
    lineTotal: item.quantity * item.unitPrice,
  }));
  const amount = items.reduce((sum, item) => sum + item.lineTotal, 0);

  return {
    id: raw.id,
    customer: raw.customer,
    table: raw.table,
    status: raw.status,
    orderTime: raw.orderTime,
    sequence: raw.sequence,
    items,
    amount,
    specialNotes: raw.specialNotes,
  };
}

export const initialAdminOrders: Order[] = [
  buildOrder({
    id: "#1032",
    customer: "Karan Malhotra",
    table: "T4",
    status: "Pending",
    orderTime: "8:12 PM",
    sequence: 9,
    items: [
      { dishId: 5, name: "Paneer Tikka", quantity: 1, unitPrice: 249 },
      { dishId: 9, name: "Dal Makhani", quantity: 1, unitPrice: 229 },
      { dishId: 10, name: "Butter Naan", quantity: 2, unitPrice: 59 },
      { dishId: 15, name: "Fresh Lime Soda", quantity: 2, unitPrice: 89 },
    ],
    specialNotes: "Extra mint chutney on the side; serve lime soda less sweet.",
  }),
  buildOrder({
    id: "#1031",
    customer: "Meera Nair",
    table: "T6",
    status: "Ready",
    orderTime: "8:04 PM",
    sequence: 8,
    items: [
      { dishId: 7, name: "Hara Bhara Kebab", quantity: 1, unitPrice: 199 },
      { dishId: 2, name: "Veg Biryani", quantity: 1, unitPrice: 249 },
      { dishId: 13, name: "Gulab Jamun", quantity: 2, unitPrice: 99 },
    ],
  }),
  buildOrder({
    id: "#1030",
    customer: "Vikram Desai",
    table: "T1",
    status: "Preparing",
    orderTime: "7:55 PM",
    sequence: 7,
    items: [
      { dishId: 8, name: "Chilli Paneer", quantity: 1, unitPrice: 229 },
      { dishId: 11, name: "Jeera Rice", quantity: 1, unitPrice: 149 },
      { dishId: 14, name: "Mango Lassi", quantity: 2, unitPrice: 119 },
    ],
    specialNotes: "Keep Chilli Paneer medium spicy.",
  }),
  buildOrder({
    id: "#1029",
    customer: "Ananya Verma",
    table: "T9",
    status: "Ready",
    orderTime: "7:42 PM",
    sequence: 6,
    items: [
      { dishId: 6, name: "Veg Spring Rolls", quantity: 2, unitPrice: 179 },
      { dishId: 13, name: "Gulab Jamun", quantity: 2, unitPrice: 99 },
    ],
  }),
  buildOrder({
    id: "#1028",
    customer: "Rohan Kapoor",
    table: "T10",
    status: "Cancelled",
    orderTime: "7:30 PM",
    sequence: 5,
    items: [
      { dishId: 1, name: "Paneer Butter Masala", quantity: 1, unitPrice: 289 },
      { dishId: 10, name: "Butter Naan", quantity: 1, unitPrice: 59 },
    ],
    specialNotes: "Guest rescheduled to tomorrow evening.",
  }),
  buildOrder({
    id: "#1027",
    customer: "Sneha Joshi",
    table: "T3",
    status: "Preparing",
    orderTime: "7:18 PM",
    sequence: 4,
    items: [
      { dishId: 1, name: "Paneer Butter Masala", quantity: 1, unitPrice: 289 },
      { dishId: 10, name: "Butter Naan", quantity: 2, unitPrice: 59 },
      { dishId: 12, name: "Idli Sambar", quantity: 1, unitPrice: 139 },
    ],
  }),
  buildOrder({
    id: "#1026",
    customer: "Amit Singh",
    table: "T7",
    status: "Pending",
    orderTime: "7:05 PM",
    sequence: 3,
    items: [
      { dishId: 5, name: "Paneer Tikka", quantity: 1, unitPrice: 249 },
      { dishId: 1, name: "Paneer Butter Masala", quantity: 1, unitPrice: 289 },
      { dishId: 2, name: "Veg Biryani", quantity: 1, unitPrice: 249 },
      { dishId: 10, name: "Butter Naan", quantity: 2, unitPrice: 59 },
      { dishId: 14, name: "Mango Lassi", quantity: 1, unitPrice: 119 },
      { dishId: 16, name: "Masala Chai", quantity: 1, unitPrice: 69 },
    ],
    specialNotes: "Anniversary dinner — serve main course together.",
  }),
  buildOrder({
    id: "#1025",
    customer: "Priya Patel",
    table: "T2",
    status: "Served",
    orderTime: "6:45 PM",
    sequence: 2,
    items: [
      { dishId: 9, name: "Dal Makhani", quantity: 1, unitPrice: 229 },
      { dishId: 11, name: "Jeera Rice", quantity: 1, unitPrice: 149 },
      { dishId: 4, name: "Chocolate Brownie", quantity: 1, unitPrice: 149 },
      { dishId: 13, name: "Gulab Jamun", quantity: 1, unitPrice: 99 },
    ],
  }),
  buildOrder({
    id: "#1024",
    customer: "Rahul Sharma",
    table: "T5",
    status: "Preparing",
    orderTime: "6:30 PM",
    sequence: 1,
    items: [
      { dishId: 1, name: "Paneer Butter Masala", quantity: 1, unitPrice: 289 },
      { dishId: 2, name: "Veg Biryani", quantity: 1, unitPrice: 249 },
      { dishId: 4, name: "Chocolate Brownie", quantity: 1, unitPrice: 149 },
      { dishId: 13, name: "Gulab Jamun", quantity: 1, unitPrice: 99 },
      { dishId: 16, name: "Masala Chai", quantity: 1, unitPrice: 69 },
    ],
    specialNotes: "No cashews on garnish.",
  }),
];
