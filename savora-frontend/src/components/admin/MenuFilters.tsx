import { RotateCcw, Search, X } from "lucide-react";

export type AvailabilityFilter = "all" | "available" | "unavailable";

interface MenuFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  availability: AvailabilityFilter;
  onAvailabilityChange: (value: AvailabilityFilter) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

function MenuFilters({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  availability,
  onAvailabilityChange,
  resultCount,
  hasActiveFilters,
  onResetFilters,
}: MenuFiltersProps) {
  const controlClass =
    "rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <section
      aria-label="Filter menu dishes"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search dishes by name or description..."
            aria-label="Search dishes by name or description"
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

        {/* Category, Availability & Count */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label htmlFor="admin-menu-category" className="sr-only">
            Filter by category
          </label>
          <select
            id="admin-menu-category"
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

          <label htmlFor="admin-menu-availability" className="sr-only">
            Filter by availability
          </label>
          <select
            id="admin-menu-availability"
            value={availability}
            onChange={(e) =>
              onAvailabilityChange(e.target.value as AvailabilityFilter)
            }
            className={`${controlClass} cursor-pointer min-w-[140px] flex-1 sm:flex-none`}
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>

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
            {resultCount} {resultCount === 1 ? "dish" : "dishes"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default MenuFilters;
