import { ArrowUpDown, RotateCcw, Search, X } from "lucide-react";
import { ORDER_STATUS_LIST, type OrderStatus } from "../../types/order";

export type OrderStatusFilter = "All" | OrderStatus;
export type OrderSortOption = "newest" | "amount-desc" | "amount-asc";

interface OrderFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatus: OrderStatusFilter;
  onStatusChange: (status: OrderStatusFilter) => void;
  statusCounts: Record<OrderStatusFilter, number>;
  sortBy: OrderSortOption;
  onSortChange: (sort: OrderSortOption) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const statusTabs: OrderStatusFilter[] = ["All", ...ORDER_STATUS_LIST];

function OrderFilters({
  search,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  statusCounts,
  sortBy,
  onSortChange,
  resultCount,
  hasActiveFilters,
  onResetFilters,
}: OrderFiltersProps) {
  return (
    <section
      aria-label="Filter and search orders"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-4"
    >
      {/* Status Tabs with Live Counts */}
      <div
        role="tablist"
        aria-label="Order status filter"
        className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
      >
        {statusTabs.map((status) => {
          const isActive = selectedStatus === status;
          const count = statusCounts[status] ?? 0;

          return (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onStatusChange(status)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors ${
                isActive
                  ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
                  : "bg-[#F5F0E5]/80 text-[#241811]/80 border-[#A3937D]/30 hover:border-[#D99A32] hover:text-[#241811]"
              }`}
            >
              <span>{status}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                  isActive
                    ? "bg-[#D99A32] text-[#241811]"
                    : "bg-[#FAF7F0] text-[#A3937D]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search, Sort & Reset Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-[#A3937D]/20">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by order ID, customer name, or table..."
            aria-label="Search orders by ID, customer name, or table"
            className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 pl-10 pr-9 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="relative flex-1 sm:flex-none">
            <ArrowUpDown
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
            />
            <label htmlFor="admin-orders-sort" className="sr-only">
              Sort orders
            </label>
            <select
              id="admin-orders-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as OrderSortOption)}
              className="w-full sm:w-auto appearance-none rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 pl-8 pr-8 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="amount-desc">Amount: High to Low</option>
              <option value="amount-asc">Amount: Low to High</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] px-3 py-2.5 text-xs font-semibold text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          )}

          <span className="text-xs font-medium text-[#A3937D] tabular-nums whitespace-nowrap px-1">
            {resultCount} {resultCount === 1 ? "order" : "orders"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default OrderFilters;
