import { Calendar, Filter, RotateCcw } from "lucide-react";

import {
  ANALYTICS_CATEGORY_OPTIONS,
  ANALYTICS_TIMEFRAMES,
} from "../../data/analytics";
import type { AnalyticsTimeframe } from "../../types/analytics";

interface AnalyticsFiltersProps {
  timeframe: AnalyticsTimeframe;
  onTimeframeChange: (timeframe: AnalyticsTimeframe) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

function AnalyticsFilters({
  timeframe,
  onTimeframeChange,
  selectedCategory,
  onCategoryChange,
  hasActiveFilters,
  onResetFilters,
}: AnalyticsFiltersProps) {
  return (
    <section
      aria-label="Analytics filters"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
    >
      {/* Timeframe Selector */}
      <div className="flex flex-wrap items-center gap-3 min-w-0">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
          <Calendar size={14} className="text-[#D99A32]" />
          <span>Timeframe</span>
        </div>

        <div
          role="group"
          aria-label="Historical trend timeframe"
          className="inline-flex items-center gap-1 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/30 p-1"
        >
          {ANALYTICS_TIMEFRAMES.map((option) => {
            const isActive = timeframe === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onTimeframeChange(option.value)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#241811] text-[#F5F0E5] shadow-xs"
                    : "text-[#241811]/75 hover:text-[#241811] hover:bg-white/60"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#241811]/60 hidden sm:inline">
          Updates historical revenue &amp; order trends
        </span>
      </div>

      {/* Category Filter & Reset */}
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#A3937D]">
          <Filter size={13} className="text-[#D99A32]" />
          <label htmlFor="analytics-category-filter">Dish Category</label>
        </div>

        <select
          id="analytics-category-filter"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 py-2 px-3.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 cursor-pointer"
        >
          {ANALYTICS_CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] px-3 py-2 text-xs font-semibold text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        )}
      </div>
    </section>
  );
}

export default AnalyticsFilters;
