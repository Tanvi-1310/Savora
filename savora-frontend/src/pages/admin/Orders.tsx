import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Flame,
  IndianRupee,
  ShoppingBag,
} from "lucide-react";

import DashboardCard from "../../components/admin/DashboardCard";
import OrderFilters, {
  type OrderSortOption,
  type OrderStatusFilter,
} from "../../components/admin/OrderFilters";
import OrdersTable from "../../components/admin/OrdersTable";
import OrderDetailsModal from "../../components/admin/OrderDetailsModal";
import { initialAdminOrders } from "../../data/orders";
import {
  canTransitionOrderStatus,
  type Order,
  type OrderStatus,
} from "../../types/order";

function Orders() {
  const [orders, setOrders] = useState<Order[]>(initialAdminOrders);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<OrderStatusFilter>("All");
  const [sortBy, setSortBy] = useState<OrderSortOption>("newest");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  const statusCounts = useMemo(() => {
    const counts: Record<OrderStatusFilter, number> = {
      All: orders.length,
      Pending: 0,
      Preparing: 0,
      Ready: 0,
      Served: 0,
      Cancelled: 0,
    };

    for (const order of orders) {
      counts[order.status] += 1;
    }

    return counts;
  }, [orders]);

  const summary = useMemo(() => {
    const activeInKitchen =
      statusCounts.Pending + statusCounts.Preparing + statusCounts.Ready;
    const totalOrderValue = orders
      .filter((order) => order.status !== "Cancelled")
      .reduce((sum, order) => sum + order.amount, 0);

    return {
      totalOrders: orders.length,
      activeInKitchen,
      servedOrders: statusCounts.Served,
      totalOrderValue,
    };
  }, [orders, statusCounts]);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matched = orders.filter((order) => {
      const matchesStatus =
        selectedStatus === "All" || order.status === selectedStatus;

      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.table.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case "amount-desc":
        sorted.sort((a, b) => b.amount - a.amount);
        break;
      case "amount-asc":
        sorted.sort((a, b) => a.amount - b.amount);
        break;
      case "newest":
      default:
        sorted.sort((a, b) => b.sequence - a.sequence);
        break;
    }

    return sorted;
  }, [orders, search, selectedStatus, sortBy]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    selectedStatus !== "All" ||
    sortBy !== "newest";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedStatus("All");
    setSortBy("newest");
  };

  const handleUpdateStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        if (!canTransitionOrderStatus(order.status, nextStatus)) return order;
        return { ...order, status: nextStatus };
      })
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Editorial Order Queue Strip */}
      <section
        aria-label="Order queue overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#241811] leading-tight">
            Order Queue
          </h2>
          <p className="font-sans text-sm text-[#241811]/70 mt-1">
            Coordinate incoming table tickets, kitchen preparation, and table
            service for this session.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-[#241811] text-[#F5F0E5] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0">
          <span
            className="w-2 h-2 rounded-full bg-[#D99A32]"
            aria-hidden="true"
          />
          <span className="tabular-nums">
            {summary.activeInKitchen} Active in Kitchen
          </span>
        </div>
      </section>

      {/* Summary Cards */}
      <section
        aria-label="Order summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
      >
        <DashboardCard
          title="Total Orders"
          value={summary.totalOrders}
          subtitle="All session tickets"
          accent="espresso"
          icon={<ShoppingBag size={18} />}
        />

        <DashboardCard
          title="Active in Kitchen"
          value={summary.activeInKitchen}
          subtitle="Pending, preparing & ready"
          accent="saffron"
          icon={<Flame size={18} />}
        />

        <DashboardCard
          title="Served Orders"
          value={summary.servedOrders}
          subtitle="Completed table service"
          accent="sage"
          icon={<CheckCircle2 size={18} />}
        />

        <DashboardCard
          title="Total Order Value"
          value={`₹${summary.totalOrderValue.toLocaleString("en-IN")}`}
          subtitle="Excludes cancelled orders"
          accent="taupe"
          icon={<IndianRupee size={18} />}
        />
      </section>

      {/* Status Tabs, Search & Sort */}
      <OrderFilters
        search={search}
        onSearchChange={setSearch}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filteredOrders.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Orders Table */}
      <OrdersTable
        orders={filteredOrders}
        onViewDetails={(order) => setSelectedOrderId(order.id)}
        onUpdateStatus={handleUpdateStatus}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}

export default Orders;
