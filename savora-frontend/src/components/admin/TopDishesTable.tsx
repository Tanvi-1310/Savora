import { Award, UtensilsCrossed } from "lucide-react";

import type { DishPerformanceMetric } from "../../types/analytics";

interface TopDishesTableProps {
  dishes: DishPerformanceMetric[];
  selectedCategory: string;
  onResetCategory: () => void;
}

function TopDishesTable({
  dishes,
  selectedCategory,
  onResetCategory,
}: TopDishesTableProps) {
  return (
    <section
      aria-label="Best-selling dishes"
      className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm overflow-hidden"
    >
      <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#A3937D]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Sample Order Item Performance
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-0.5">
            Best-Selling Dishes
          </h3>
        </div>

        <span className="text-xs font-medium text-[#A3937D] tabular-nums">
          {dishes.length} {dishes.length === 1 ? "dish" : "dishes"} with
          recorded sample orders
        </span>
      </div>

      {dishes.length === 0 ? (
        <div className="p-10 text-center">
          <div className="w-11 h-11 rounded-2xl bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
            <UtensilsCrossed size={20} />
          </div>
          <h4 className="font-serif text-2xl font-semibold text-[#241811] mt-3">
            No ordered dishes in {selectedCategory}
          </h4>
          <p className="text-sm text-[#241811]/70 mt-1 max-w-md mx-auto">
            Only dishes present in non-cancelled sample order line items are
            ranked here.
          </p>
          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={onResetCategory}
              className="mt-4 inline-flex items-center px-4 py-2 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
            >
              View All Categories
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#F5F0E5] border-b border-[#A3937D]/25">
                <tr>
                  <th className="px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                    Rank
                  </th>
                  <th className="px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                    Dish
                  </th>
                  <th className="px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                    Category
                  </th>
                  <th className="px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                    Units Sold
                  </th>
                  <th className="px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                    Revenue
                  </th>
                  <th className="px-5 py-3 text-right text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                    Menu Availability
                  </th>
                </tr>
              </thead>
              <tbody>
                {dishes.map((dish) => (
                  <tr
                    key={dish.dishId}
                    className="border-b border-[#A3937D]/15 last:border-none hover:bg-[#F5F0E5]/55 transition-colors"
                  >
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold tabular-nums ${
                          dish.rank <= 3
                            ? "bg-[#241811] text-[#D99A32]"
                            : "bg-[#F5F0E5] text-[#241811]/75 border border-[#A3937D]/25"
                        }`}
                      >
                        {dish.rank <= 3 ? (
                          <span className="inline-flex items-center gap-0.5">
                            {dish.rank === 1 && <Award size={12} />}
                            <span>#{dish.rank}</span>
                          </span>
                        ) : (
                          `#${dish.rank}`
                        )}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <p className="text-sm font-semibold text-[#241811]">
                        {dish.name}
                      </p>
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/25 text-xs font-medium text-[#241811]/85">
                        {dish.category}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap text-sm font-semibold text-[#241811] tabular-nums">
                      {dish.unitsSold}
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap text-sm font-semibold text-[#241811] tabular-nums">
                      ₹{dish.revenue.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                          dish.available
                            ? "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55"
                            : "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/40"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            dish.available ? "bg-[#6F7356]" : "bg-[#A3937D]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{dish.available ? "Available" : "Unavailable"}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-[#A3937D]/15 md:hidden">
            {dishes.map((dish) => (
              <div key={dish.dishId} className="p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center px-2 py-1 rounded-lg text-xs font-bold tabular-nums shrink-0 ${
                        dish.rank <= 3
                          ? "bg-[#241811] text-[#D99A32]"
                          : "bg-[#F5F0E5] text-[#241811]/75 border border-[#A3937D]/25"
                      }`}
                    >
                      #{dish.rank}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#241811] truncate">
                        {dish.name}
                      </p>
                      <p className="text-xs text-[#A3937D]">{dish.category}</p>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${
                      dish.available
                        ? "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55"
                        : "bg-[#F5F0E5] text-[#A3937D] border-[#A3937D]/40"
                    }`}
                  >
                    {dish.available ? "Available" : "Unavailable"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs rounded-xl bg-[#F5F0E5]/75 border border-[#A3937D]/20 px-3 py-2 tabular-nums">
                  <span>
                    Units Sold:{" "}
                    <strong className="text-[#241811]">{dish.unitsSold}</strong>
                  </span>
                  <span>
                    Revenue:{" "}
                    <strong className="text-[#241811]">
                      ₹{dish.revenue.toLocaleString("en-IN")}
                    </strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default TopDishesTable;
