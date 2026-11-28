import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import MenuHero from "../../components/customer/MenuHero";
import MenuSearch, {
  type MenuSortOption,
} from "../../components/customer/MenuSearch";
import MenuCategories from "../../components/customer/MenuCategories";
import DishGrid from "../../components/customer/DishGrid";
import { menuItems } from "../../data/menu";
import { useCart } from "../../context/cartContextObject";
import type { Dish } from "../../types/menu";

function Menu() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<MenuSortOption>("default");
  const {
    quantitiesByDishId: cartQuantities,
    totalItems: totalCount,
    subtotal: totalAmount,
    addItem: handleAddDish,
    decrementItem,
    clearCart,
  } = useCart();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(menuItems.map((dish) => dish.category)));
    return ["All", ...unique];
  }, []);

  const filteredDishes = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matched = menuItems.filter((dish) => {
      const matchesSearch =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query) ||
        Boolean(dish.description?.toLowerCase().includes(query));

      const matchesCategory =
        selectedCategory === "All" || dish.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "available":
        sorted.sort((a, b) => Number(b.available) - Number(a.available));
        break;
      default:
        break;
    }

    return sorted;
  }, [search, selectedCategory, sortBy]);

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSortBy("default");
  };

  const handleDecrementDish = (dish: Dish) => {
    decrementItem(dish.id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-scallop-pattern text-[#241811] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <MenuHero />

        {/* Secondary Compact Filter & Search Toolbar */}
        <section
          aria-label="Menu filters"
          className="max-w-7xl mx-auto px-5 sm:px-8 pt-7 pb-2"
        >
          <div className="rounded-2xl bg-[#FAF7F0]/65 backdrop-blur-sm border border-[#A3937D]/20 px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <MenuCategories
              categories={categories}
              selected={selectedCategory}
              setSelected={setSelectedCategory}
            />

            <MenuSearch
              search={search}
              setSearch={setSearch}
              sortBy={sortBy}
              setSortBy={setSortBy}
              resultCount={filteredDishes.length}
            />
          </div>
        </section>

        {/* Editorial 3-Column Floating Dish Grid */}
        <DishGrid
          dishes={filteredDishes}
          searchQuery={search}
          selectedCategory={selectedCategory}
          onResetFilters={handleResetFilters}
          cartQuantities={cartQuantities}
          onAddDish={handleAddDish}
          onDecrementDish={handleDecrementDish}
        />

        {/* Functional Selection Summary Bar */}
        {totalCount > 0 && (
          <div className="sticky bottom-4 z-30 max-w-3xl mx-auto px-4 sm:px-8 pb-6">
            <div className="rounded-2xl bg-[#241811] text-[#F5F0E5] border border-[#D99A32]/45 shadow-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#D99A32]/15 text-[#D99A32] flex items-center justify-center shrink-0">
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#D99A32]">
                    Selected Tasting List
                  </p>
                  <p className="font-serif text-xl text-[#F5F0E5]">
                    {totalCount} {totalCount === 1 ? "dish" : "dishes"} · ₹
                    {totalAmount}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={clearCart}
                  className="px-4 py-2 rounded-full border border-[#A3937D]/40 text-xs uppercase tracking-[0.14em] text-[#F5F0E5]/85 hover:border-[#D99A32] hover:text-[#D99A32] transition-colors"
                >
                  Clear
                </button>

                <Link
                  to="/reservation"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#C28624] transition-colors"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Menu;
