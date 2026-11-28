import { SearchX, UtensilsCrossed } from "lucide-react";

import type { Dish } from "../../types/menu";
import MenuRow from "./MenuRow";

interface MenuTableProps {
  dishes: Dish[];
  onEdit: (dish: Dish) => void;
  onDelete: (dish: Dish) => void;
  onToggleAvailability: (id: number) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

function MenuTable({
  dishes,
  onEdit,
  onDelete,
  onToggleAvailability,
  hasActiveFilters,
  onResetFilters,
}: MenuTableProps) {
  if (dishes.length === 0) {
    return (
      <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-10 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
          {hasActiveFilters ? (
            <SearchX size={22} />
          ) : (
            <UtensilsCrossed size={22} />
          )}
        </div>

        <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-4">
          {hasActiveFilters ? "No matching dishes found" : "No dishes in catalog"}
        </h3>

        <p className="text-sm text-[#241811]/70 mt-1.5 max-w-md mx-auto">
          {hasActiveFilters
            ? "Try adjusting your search query, category, or availability filter."
            : "Add a new dish to start building your restaurant menu."}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center px-5 py-2.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#F5F0E5] border-b border-[#A3937D]/25">
            <tr>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Dish
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Category
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Price
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Availability
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {dishes.map((item) => (
              <MenuRow
                key={`${item.id}-${item.image}`}
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleAvailability={onToggleAvailability}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MenuTable;
