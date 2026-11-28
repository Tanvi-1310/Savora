import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  CustomerOrderContext,
  type CustomerOrderContextValue,
} from "./customerOrderContextObject";
import { initialSampleCustomerOrders } from "../data/customerOrders";
import { menuItems } from "../data/menu";
import {
  calculateCustomerOrderTotals,
  DEMO_PAYMENT_METHODS,
  type CustomerOrder,
  type PlaceDemoOrderInput,
} from "../types/customerOrder";
import type { OrderItem } from "../types/order";

const menuLookup = new Map(menuItems.map((dish) => [dish.id, dish]));

export function CustomerOrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<CustomerOrder[]>(
    initialSampleCustomerOrders
  );
  const nextSequenceRef = useRef<number>(2042);

  const placeDemoOrder = useCallback(
    (input: PlaceDemoOrderInput): CustomerOrder => {
      const customerName = input.customerName.trim();
      const customerEmail = input.customerEmail.trim();
      const customerPhone = input.customerPhone.trim();
      const tableNumber = input.tableNumber?.trim();

      if (customerName.length < 2) {
        throw new Error("Customer name is required to place a demo order.");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
        throw new Error("A valid customer email is required.");
      }

      const phoneDigits = customerPhone.replace(/[\s\-()+]/g, "");
      if (!/^\d{10,15}$/.test(phoneDigits)) {
        throw new Error("A valid 10 to 15 digit phone number is required.");
      }

      if (input.orderType === "Dine-In" && !tableNumber) {
        throw new Error("Table number is required for Dine-In orders.");
      }

      if (!DEMO_PAYMENT_METHODS.includes(input.paymentMethod)) {
        throw new Error("Selected payment method is invalid.");
      }

      if (!Array.isArray(input.items) || input.items.length === 0) {
        throw new Error("Cannot place an empty order.");
      }

      const orderItems: OrderItem[] = [];
      for (const entry of input.items) {
        const qty = Number(entry.quantity);
        if (!Number.isInteger(qty) || qty <= 0) {
          throw new Error("Every order item must have a positive quantity.");
        }

        const canonicalDish = menuLookup.get(entry.dish.id) ?? entry.dish;
        if (!canonicalDish.available) {
          throw new Error(
            `${canonicalDish.name} is currently unavailable and cannot be ordered.`
          );
        }

        orderItems.push({
          dishId: canonicalDish.id,
          name: canonicalDish.name,
          quantity: qty,
          unitPrice: canonicalDish.price,
          lineTotal: canonicalDish.price * qty,
        });
      }

      const subtotal = orderItems.reduce(
        (sum, item) => sum + item.lineTotal,
        0
      );
      const totals = calculateCustomerOrderTotals(subtotal);

      const seq = nextSequenceRef.current;
      nextSequenceRef.current += 1;

      const orderNumber = `ORD-${seq}`;
      const id = `session-ord-${seq}-${Date.now()}`;

      const createdOrder: CustomerOrder = {
        id,
        orderNumber,
        customerName,
        customerEmail,
        customerPhone,
        orderType: input.orderType,
        tableNumber: input.orderType === "Dine-In" ? tableNumber : undefined,
        items: orderItems,
        ...totals,
        paymentMethod: input.paymentMethod,
        status: "Pending",
        kitchenInstructions: input.kitchenInstructions?.trim() || undefined,
        createdAt: new Date().toISOString(),
        isSample: false,
      };

      setOrders((prev) => [createdOrder, ...prev]);

      return createdOrder;
    },
    []
  );

  const getOrderById = useCallback(
    (idOrOrderNumber: string): CustomerOrder | undefined => {
      const normalized = idOrOrderNumber.trim().toLowerCase();
      if (!normalized) return undefined;
      return orders.find(
        (order) =>
          order.id.toLowerCase() === normalized ||
          order.orderNumber.toLowerCase() === normalized
      );
    },
    [orders]
  );

  const value = useMemo<CustomerOrderContextValue>(
    () => ({
      orders,
      placeDemoOrder,
      getOrderById,
    }),
    [orders, placeDemoOrder, getOrderById]
  );

  return (
    <CustomerOrderContext.Provider value={value}>
      {children}
    </CustomerOrderContext.Provider>
  );
}
