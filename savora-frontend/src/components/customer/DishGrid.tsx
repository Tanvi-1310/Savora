import { SearchX, UtensilsCrossed } from "lucide-react";

import DishCard from "./DishCard";
import type { Dish } from "../../types/menu";

interface DishGridProps {
  dishes: Dish[];
  searchQuery?: string;
  selectedCategory?: string;
  onResetFilters?: () => void;
  cartQuantities?: Record<number, number>;
  onAddDish?: (dish: Dish) => void;
  onDecrementDish?: (dish: Dish) => void;
}

function DishGrid({
  dishes,
  searchQuery = "",
  selectedCategory = "All",
  onResetFilters,
  cartQuantities,
  onAddDish,
  onDecrementDish,
}: DishGridProps) {
  if (dishes.length === 0) {
    const hasSearch = searchQuery.trim().length > 0;
    const hasCategory = selectedCategory !== "All";

    const emptyTitle = hasSearch
      ? `No dishes match "${searchQuery.trim()}"`
      : hasCategory
      ? `No dishes in "${selectedCategory}"`
      : "No dishes currently listed";

    const emptyDescription =
      hasSearch && hasCategory
        ? `We couldn't find any dishes matching your search within ${selectedCategory}.`
        : hasSearch
        ? "Try checking the spelling or clearing your search to view all courses."
        : hasCategory
        ? "Select another category to explore our full kitchen offerings."
        : "Please check back soon for updated seasonal dishes.";

    return (
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="max-w-lg mx-auto rounded-3xl bg-[#FAF7F0]/90 border border-[#A3937D]/30 p-10 text-center shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
            {hasSearch ? <SearchX size={24} /> : <UtensilsCrossed size={24} />}
          </div>

          <h2 className="font-serif text-3xl font-semibold text-[#241811] mt-5">
            {emptyTitle}
          </h2>

          <p className="text-sm text-[#241811]/70 mt-2.5 leading-relaxed">
            {emptyDescription}
          </p>

          {(hasSearch || hasCategory) && onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center px-6 py-2.5 rounded-full bg-[#241811] text-[#F5F0E5] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-4 pb-12 sm:pb-16">
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            quantity={cartQuantities?.[dish.id] ?? 0}
            onAdd={onAddDish}
            onDecrement={onDecrementDish}
          />
        ))}
      </div>
    </section>
  );
}

export default DishGrid;
