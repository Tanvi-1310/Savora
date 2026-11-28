import { createContext, useContext } from "react";

import type {
  CustomerOrder,
  PlaceDemoOrderInput,
} from "../types/customerOrder";

export interface CustomerOrderContextValue {
  orders: CustomerOrder[];
  placeDemoOrder: (input: PlaceDemoOrderInput) => CustomerOrder;
  getOrderById: (idOrOrderNumber: string) => CustomerOrder | undefined;
}

export const CustomerOrderContext = createContext<
  CustomerOrderContextValue | undefined
>(undefined);

export function useCustomerOrders(): CustomerOrderContextValue {
  const context = useContext(CustomerOrderContext);
  if (!context) {
    throw new Error(
      "useCustomerOrders must be used within a CustomerOrderProvider"
    );
  }
  return context;
}
