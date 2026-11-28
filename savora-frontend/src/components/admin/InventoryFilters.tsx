import { ArrowUpDown, RotateCcw, Search, X } from "lucide-react";

import {
  INVENTORY_STATUS_LIST,
  type InventoryStatus,
} from "../../types/inventory";

export type InventoryStatusFilter = "All" | InventoryStatus;
export type InventorySortOption =
  | "alpha"
  | "stock-asc"
  | "stock-desc"
  | "valuation-desc";

interface InventoryFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatus: InventoryStatusFilter;
  onStatusChange: (status: InventoryStatusFilter) => void;
  statusCounts: Record<InventoryStatusFilter, number>;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: InventorySortOption;
  onSortChange: (sort: InventorySortOption) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const statusTabs: InventoryStatusFilter[] = ["All", ...INVENTORY_STATUS_LIST];

function InventoryFilters({
  search,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  statusCounts,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  resultCount,
  hasActiveFilters,
  onResetFilters,
}: InventoryFiltersProps) {
  const controlClass =
    "rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 px-3.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <section
      aria-label="Filter and search inventory"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-4"
    >
      {/* Status Filter Tabs */}
      <div
        role="tablist"
        aria-label="Inventory stock status filter"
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

      {/* Search, Category, Sort & Reset Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-[#A3937D]/20">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by ingredient name, SKU, or supplier..."
            aria-label="Search inventory by ingredient name, SKU, or supplier"
            className={`${controlClass} w-full pl-10 pr-9 placeholder:text-[#A3937D]`}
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
          <label htmlFor="admin-inventory-category" className="sr-only">
            Filter by category
          </label>
          <select
            id="admin-inventory-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className={`${controlClass} cursor-pointer min-w-[150px] flex-1 sm:flex-none`}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>

          <div className="relative flex-1 sm:flex-none">
            <ArrowUpDown
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
            />
            <label htmlFor="admin-inventory-sort" className="sr-only">
              Sort inventory
            </label>
            <select
              id="admin-inventory-sort"
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as InventorySortOption)
              }
              className="w-full sm:w-auto appearance-none rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2.5 pl-8 pr-8 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
            >
              <option value="alpha">Sort: Alphabetical</option>
              <option value="stock-asc">Stock %: Lowest First</option>
              <option value="stock-desc">Stock %: Highest First</option>
              <option value="valuation-desc">Valuation: Highest First</option>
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
            {resultCount} {resultCount === 1 ? "item" : "items"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default InventoryFilters;
