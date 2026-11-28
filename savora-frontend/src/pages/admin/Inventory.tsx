import { useMemo, useState } from "react";
import {
  AlertTriangle,
  IndianRupee,
  Package,
  Plus,
  Truck,
} from "lucide-react";

import DashboardCard from "../../components/admin/DashboardCard";
import InventoryFilters, {
  type InventorySortOption,
  type InventoryStatusFilter,
} from "../../components/admin/InventoryFilters";
import InventoryTable from "../../components/admin/InventoryTable";
import InventoryFormModal from "../../components/admin/InventoryFormModal";
import StockAdjustmentModal, {
  type StockAdjustmentSubmitPayload,
} from "../../components/admin/StockAdjustmentModal";
import DeleteInventoryModal from "../../components/admin/DeleteInventoryModal";
import {
  initialInventoryItems,
  initialStockAdjustments,
} from "../../data/inventoryItems";
import {
  deriveInventoryStatus,
  getLocalDateString,
  getStockPercentageForSort,
  INVENTORY_CATEGORIES,
  type InventoryItem,
  type StockAdjustmentEntry,
} from "../../types/inventory";

function formatSessionTimestamp(): string {
  const timeStr = new Date().toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `Today, ${timeStr}`;
}

function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>(initialInventoryItems);
  const [adjustmentHistory, setAdjustmentHistory] = useState<
    StockAdjustmentEntry[]
  >(initialStockAdjustments);

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<InventoryStatusFilter>("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<InventorySortOption>("alpha");

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<number | null>(null);
  const [adjustingItemId, setAdjustingItemId] = useState<number | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null);

  const editingItem = useMemo(
    () => items.find((item) => item.id === editingItemId) ?? null,
    [items, editingItemId]
  );

  const adjustingItem = useMemo(
    () => items.find((item) => item.id === adjustingItemId) ?? null,
    [items, adjustingItemId]
  );

  const deletingItem = useMemo(
    () => items.find((item) => item.id === deletingItemId) ?? null,
    [items, deletingItemId]
  );

  const itemCategories = useMemo(
    () =>
      Array.from(
        new Set([...INVENTORY_CATEGORIES, ...items.map((item) => item.category)])
      ),
    [items]
  );

  const filterCategories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );

  const existingSkus = useMemo(
    () => items.map((item) => ({ id: item.id, sku: item.sku })),
    [items]
  );

  // Dynamically derived KPIs updated on every item or stock change
  const kpis = useMemo(() => {
    let stockAlerts = 0;
    let criticalOrOut = 0;
    let totalValuation = 0;
    const uniqueSuppliers = new Set<string>();
    const uniqueCategories = new Set<string>();

    for (const item of items) {
      const status = deriveInventoryStatus(item.quantity, item.minThreshold);
      if (status !== "In Stock") {
        stockAlerts += 1;
      }
      if (status === "Critical" || status === "Out of Stock") {
        criticalOrOut += 1;
      }
      totalValuation += item.quantity * item.unitCost;

      const supplierKey = item.supplier.trim().toLowerCase();
      if (supplierKey) {
        uniqueSuppliers.add(supplierKey);
      }

      if (item.category.trim()) {
        uniqueCategories.add(item.category.trim());
      }
    }

    return {
      totalIngredients: items.length,
      categoryCount: uniqueCategories.size,
      stockAlerts,
      criticalOrOut,
      totalValuation: Math.round(totalValuation),
      activeSuppliers: uniqueSuppliers.size,
    };
  }, [items]);

  const categoryScopedItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const statusCounts = useMemo(() => {
    const counts: Record<InventoryStatusFilter, number> = {
      All: categoryScopedItems.length,
      "In Stock": 0,
      Low: 0,
      Critical: 0,
      "Out of Stock": 0,
    };

    for (const item of categoryScopedItems) {
      const status = deriveInventoryStatus(item.quantity, item.minThreshold);
      counts[status] += 1;
    }

    return counts;
  }, [categoryScopedItems]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matched = categoryScopedItems.filter((item) => {
      const status = deriveInventoryStatus(item.quantity, item.minThreshold);
      const matchesStatus =
        selectedStatus === "All" || status === selectedStatus;

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.supplier.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case "stock-asc":
        sorted.sort(
          (a, b) =>
            getStockPercentageForSort(a.quantity, a.minThreshold) -
              getStockPercentageForSort(b.quantity, b.minThreshold) ||
            a.name.localeCompare(b.name)
        );
        break;
      case "stock-desc":
        sorted.sort(
          (a, b) =>
            getStockPercentageForSort(b.quantity, b.minThreshold) -
              getStockPercentageForSort(a.quantity, a.minThreshold) ||
            a.name.localeCompare(b.name)
        );
        break;
      case "valuation-desc":
        sorted.sort(
          (a, b) =>
            b.quantity * b.unitCost - a.quantity * a.unitCost ||
            a.name.localeCompare(b.name)
        );
        break;
      case "alpha":
      default:
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return sorted;
  }, [categoryScopedItems, search, selectedStatus, sortBy]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    selectedStatus !== "All" ||
    selectedCategory !== "All" ||
    sortBy !== "alpha";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedStatus("All");
    setSelectedCategory("All");
    setSortBy("alpha");
  };

  const handleAddIngredient = (payload: Omit<InventoryItem, "id">) => {
    setItems((prev) => {
      const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      return [{ ...payload, id: nextId }, ...prev];
    });
    setAddModalOpen(false);
  };

  const handleEditIngredient = (payload: Omit<InventoryItem, "id">) => {
    if (editingItemId === null) return;
    setItems((prev) => {
      const next = prev.map((item) =>
        item.id === editingItemId ? { ...payload, id: editingItemId } : item
      );
      if (
        selectedCategory !== "All" &&
        !next.some((item) => item.category === selectedCategory)
      ) {
        setSelectedCategory("All");
      }
      return next;
    });
    setEditingItemId(null);
  };

  const handleDeleteIngredient = (id: number) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (
        selectedCategory !== "All" &&
        !next.some((item) => item.category === selectedCategory)
      ) {
        setSelectedCategory("All");
      }
      return next;
    });
    setDeletingItemId(null);
  };

  const handleConfirmAdjustment = ({
    itemId,
    type,
    newQty,
    delta,
    reason,
  }: StockAdjustmentSubmitPayload) => {
    const targetItem = items.find((item) => item.id === itemId);
    if (!targetItem) return;

    const today = getLocalDateString(0);

    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        return {
          ...item,
          quantity: newQty,
          lastRestocked: type === "restock" ? today : item.lastRestocked,
        };
      })
    );

    setAdjustmentHistory((prev) => {
      const nextHistoryId =
        prev.reduce((max, entry) => Math.max(max, entry.id), 0) + 1;
      const newEntry: StockAdjustmentEntry = {
        id: nextHistoryId,
        itemId: targetItem.id,
        itemName: targetItem.name,
        delta,
        previousQty: targetItem.quantity,
        newQty,
        unit: targetItem.unit,
        reason,
        timestamp: formatSessionTimestamp(),
      };
      return [newEntry, ...prev];
    });

    setAdjustingItemId(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Editorial Pantry Header */}
      <section
        aria-label="Inventory overview"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
            SAVORA / PANTRY &amp; STOCK
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-serif text-3xl sm:text-[2rem] font-semibold text-[#241811] leading-none">
              Inventory.
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D99A32]">
              THE ART OF STOCKING
            </span>
          </div>
          <p className="font-sans text-xs text-[#241811]/65 mt-2">
            Monitor ingredient levels, reorder thresholds, and session stock
            adjustments using sample pantry data.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-4 py-2.5 text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
        >
          <Plus size={16} />
          <span>Add Ingredient</span>
        </button>
      </section>

      {/* KPI Summary Cards */}
      <section
        aria-label="Inventory summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
      >
        <DashboardCard
          title="Total Ingredients"
          value={kpis.totalIngredients}
          subtitle={`${kpis.categoryCount} pantry categories`}
          accent="espresso"
          icon={<Package size={18} />}
        />

        <DashboardCard
          title="Stock Alerts"
          value={kpis.stockAlerts}
          subtitle={`${kpis.criticalOrOut} critical or out of stock`}
          accent="saffron"
          icon={<AlertTriangle size={18} />}
        />

        <DashboardCard
          title="Stock Valuation"
          value={`₹${kpis.totalValuation.toLocaleString("en-IN")}`}
          subtitle="Estimated sample stock value"
          accent="sage"
          icon={<IndianRupee size={18} />}
        />

        <DashboardCard
          title="Active Suppliers"
          value={kpis.activeSuppliers}
          subtitle="Unique demo vendors"
          accent="taupe"
          icon={<Truck size={18} />}
        />
      </section>

      {/* Search, Status Tabs, Category & Sort */}
      <InventoryFilters
        search={search}
        onSearchChange={setSearch}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
        categories={filterCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filteredItems.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Inventory Table & Mobile Cards */}
      <InventoryTable
        items={filteredItems}
        onAdjustStock={(item) => setAdjustingItemId(item.id)}
        onEdit={(item) => setEditingItemId(item.id)}
        onDelete={(item) => setDeletingItemId(item.id)}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
        onAddIngredient={() => setAddModalOpen(true)}
      />

      {/* Add Ingredient Modal */}
      <InventoryFormModal
        mode="add"
        isOpen={addModalOpen}
        categories={itemCategories}
        existingSkus={existingSkus}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddIngredient}
      />

      {/* Edit Ingredient Modal */}
      <InventoryFormModal
        mode="edit"
        isOpen={Boolean(editingItem)}
        initialItem={editingItem}
        categories={itemCategories}
        existingSkus={existingSkus}
        onClose={() => setEditingItemId(null)}
        onSubmit={handleEditIngredient}
      />

      {/* Stock Adjustment & History Modal */}
      <StockAdjustmentModal
        item={adjustingItem}
        history={adjustmentHistory}
        onClose={() => setAdjustingItemId(null)}
        onConfirmAdjustment={handleConfirmAdjustment}
      />

      {/* Delete Confirmation Modal */}
      <DeleteInventoryModal
        item={deletingItem}
        onClose={() => setDeletingItemId(null)}
        onConfirm={handleDeleteIngredient}
      />
    </div>
  );
}

export default Inventory;
