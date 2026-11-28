import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import MenuFilters, {
  type AvailabilityFilter,
} from "../../components/admin/MenuFilters";
import AddDishModal from "../../components/admin/AddDishModal";
import EditDishModal from "../../components/admin/EditDishModal";
import DeleteDishModal from "../../components/admin/DeleteDishModal";
import MenuTable from "../../components/admin/MenuTable";
import { menuItems } from "../../data/menu";
import type { Dish } from "../../types/menu";

function MenuManagement() {
  const [dishes, setDishes] = useState<Dish[]>(menuItems);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [availability, setAvailability] = useState<AvailabilityFilter>("all");

  const [addOpen, setAddOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [deletingDish, setDeletingDish] = useState<Dish | null>(null);

  const dishCategories = useMemo(
    () => Array.from(new Set(dishes.map((dish) => dish.category))),
    [dishes]
  );

  const filterCategories = useMemo(
    () => ["All", ...dishCategories],
    [dishCategories]
  );

  const availableCount = useMemo(
    () => dishes.filter((dish) => dish.available).length,
    [dishes]
  );

  const filteredDishes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return dishes.filter((dish) => {
      const matchesSearch =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        Boolean(dish.description?.toLowerCase().includes(query));

      const matchesCategory =
        selectedCategory === "All" || dish.category === selectedCategory;

      const matchesAvailability =
        availability === "all" ||
        (availability === "available" && dish.available) ||
        (availability === "unavailable" && !dish.available);

      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [dishes, search, selectedCategory, availability]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    selectedCategory !== "All" ||
    availability !== "all";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setAvailability("all");
  };

  const handleAddDish = (newDishData: Omit<Dish, "id">) => {
    setDishes((prev) => {
      const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      return [{ ...newDishData, id: nextId }, ...prev];
    });
    setAddOpen(false);
  };

  const handleUpdateDish = (updatedDish: Dish) => {
    setDishes((prev) =>
      prev.map((item) => (item.id === updatedDish.id ? updatedDish : item))
    );
    setEditingDish(null);
  };

  const handleDeleteDish = (id: number) => {
    setDishes((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (
        selectedCategory !== "All" &&
        !next.some((item) => item.category === selectedCategory)
      ) {
        setSelectedCategory("All");
      }
      return next;
    });
    setDeletingDish(null);
  };

  const handleToggleAvailability = (id: number) => {
    setDishes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Menu Catalog Overview Strip */}
      <section
        aria-label="Menu catalog overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#241811] leading-tight">
            Menu Catalog
          </h2>
          <p className="font-sans text-sm text-[#241811]/70 mt-1">
            Manage dishes, pricing, and availability for your current session.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3 py-2 text-xs text-[#241811] tabular-nums">
            <span className="text-[#A3937D] font-medium">Dishes</span>
            <span className="font-bold">{dishes.length}</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-[#A5A68C]/20 border border-[#A5A68C]/40 px-3 py-2 text-xs text-[#241811] tabular-nums">
            <span className="text-[#241811]/75 font-medium">Available</span>
            <span className="font-bold">{availableCount}</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/25 px-3 py-2 text-xs text-[#241811] tabular-nums">
            <span className="text-[#A3937D] font-medium">Categories</span>
            <span className="font-bold">{dishCategories.length}</span>
          </div>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-4 py-2 text-xs sm:text-sm font-semibold text-[#241811] transition-colors shadow-sm whitespace-nowrap"
          >
            <Plus size={16} />
            <span>Add Dish</span>
          </button>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <MenuFilters
        search={search}
        onSearchChange={setSearch}
        categories={filterCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        availability={availability}
        onAvailabilityChange={setAvailability}
        resultCount={filteredDishes.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Dish Catalog Table */}
      <MenuTable
        dishes={filteredDishes}
        onEdit={(dish) => setEditingDish(dish)}
        onDelete={(dish) => setDeletingDish(dish)}
        onToggleAvailability={handleToggleAvailability}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Modals */}
      <AddDishModal
        isOpen={addOpen}
        categories={dishCategories}
        onClose={() => setAddOpen(false)}
        onAdd={handleAddDish}
      />

      <EditDishModal
        isOpen={Boolean(editingDish)}
        dish={editingDish}
        categories={dishCategories}
        onClose={() => setEditingDish(null)}
        onSave={handleUpdateDish}
      />

      <DeleteDishModal
        dish={deletingDish}
        onClose={() => setDeletingDish(null)}
        onConfirm={handleDeleteDish}
      />
    </div>
  );
}

export default MenuManagement;
