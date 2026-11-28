import { ArrowUpDown, Search, X } from "lucide-react";

export type MenuSortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "available";

interface MenuSearchProps {
  search: string;
  setSearch: (value: string) => void;
  sortBy: MenuSortOption;
  setSortBy: (value: MenuSortOption) => void;
  resultCount: number;
}

function MenuSearch({
  search,
  setSearch,
  sortBy,
  setSortBy,
  resultCount,
}: MenuSearchProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
      {/* Compact Search Input */}
      <div className="relative flex-1 sm:w-56 lg:w-64 min-w-0">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          size={15}
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes..."
          aria-label="Search dishes"
          className="w-full rounded-full bg-[#FAF7F0]/90 border border-[#A3937D]/30 py-2 pl-9 pr-8 text-xs sm:text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/20 transition-all"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#A3937D] hover:text-[#241811] transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Compact Sort & Count */}
      <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
        <div className="relative">
          <ArrowUpDown
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
          />
          <label htmlFor="menu-sort" className="sr-only">
            Sort dishes
          </label>
          <select
            id="menu-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as MenuSortOption)}
            className="appearance-none rounded-full bg-[#FAF7F0]/90 border border-[#A3937D]/30 py-2 pl-8 pr-7 text-xs text-[#241811] focus:outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/20 cursor-pointer"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low–High</option>
            <option value="price-desc">Price: High–Low</option>
            <option value="name-asc">Name: A–Z</option>
            <option value="available">Available First</option>
          </select>
        </div>

        <span className="text-[11px] uppercase tracking-[0.14em] text-[#A3937D] font-medium whitespace-nowrap">
          {resultCount} {resultCount === 1 ? "dish" : "dishes"}
        </span>
      </div>
    </div>
  );
}

export default MenuSearch;
