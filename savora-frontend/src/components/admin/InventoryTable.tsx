import {
  FileText,
  Package,
  Pencil,
  SearchX,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";

import InventoryStatusBadge from "./InventoryStatusBadge";
import {
  deriveInventoryStatus,
  formatQuantity,
  formatRestockedDate,
  getStockIndicatorPercent,
  type InventoryItem,
} from "../../types/inventory";

interface InventoryTableProps {
  items: InventoryItem[];
  onAdjustStock: (item: InventoryItem) => void;
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onAddIngredient: () => void;
}

function StockLevelBar({
  quantity,
  minThreshold,
}: {
  quantity: number;
  minThreshold: number;
}) {
  const status = deriveInventoryStatus(quantity, minThreshold);
  const percent = getStockIndicatorPercent(quantity, minThreshold);

  const barColor =
    status === "In Stock"
      ? "bg-[#A5A68C]"
      : status === "Low"
      ? "bg-[#D99A32]"
      : status === "Critical"
      ? "bg-[#241811]"
      : "bg-red-600";

  return (
    <div
      className="w-24 h-1.5 rounded-full bg-[#E8E0D2] overflow-hidden mt-1.5"
      aria-hidden="true"
    >
      <div
        className={`h-full rounded-full transition-all duration-200 ${barColor}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

function InventoryTable({
  items,
  onAdjustStock,
  onEdit,
  onDelete,
  hasActiveFilters,
  onResetFilters,
  onAddIngredient,
}: InventoryTableProps) {
  if (items.length === 0) {
    return (
      <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-10 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto">
          {hasActiveFilters ? <SearchX size={22} /> : <Package size={22} />}
        </div>

        <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-4">
          {hasActiveFilters
            ? "No matching ingredients found"
            : "Your pantry catalog is empty"}
        </h3>

        <p className="text-sm text-[#241811]/70 mt-1.5 max-w-md mx-auto">
          {hasActiveFilters
            ? "Try adjusting the status tab, category dropdown, search query, or sort filter."
            : "Add your first ingredient to begin tracking stock levels and reorder alerts."}
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
            >
              Reset Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={onAddIngredient}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#D99A32] text-[#241811] text-xs font-semibold hover:bg-[#C28624] transition-colors"
            >
              Add Ingredient
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F5F0E5] border-b border-[#A3937D]/25">
              <tr>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Ingredient / SKU
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Category
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Current Stock
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Reorder Level
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Unit Cost
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Supplier
                </th>
                <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Status
                </th>
                <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => {
                const itemValue = Math.round(item.quantity * item.unitCost);

                return (
                  <tr
                    key={item.id}
                    className="border-b border-[#A3937D]/15 last:border-none hover:bg-[#F5F0E5]/55 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#241811]">
                          {item.name}
                        </span>
                        {item.notes && (
                          <span
                            title={item.notes}
                            aria-label="Includes pantry notes"
                            className="text-[#D99A32]"
                          >
                            <FileText size={13} />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#A3937D] mt-0.5 tabular-nums">
                        {item.sku} · Restocked{" "}
                        {formatRestockedDate(item.lastRestocked)}
                      </p>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/25 text-xs font-medium text-[#241811]/85">
                        {item.category}
                      </span>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <p className="text-sm font-semibold text-[#241811] tabular-nums">
                        {formatQuantity(item.quantity, item.unit)}
                      </p>
                      <StockLevelBar
                        quantity={item.quantity}
                        minThreshold={item.minThreshold}
                      />
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-xs font-medium text-[#241811]/80 tabular-nums">
                      {formatQuantity(item.minThreshold, item.unit)}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <p className="text-sm font-semibold text-[#241811] tabular-nums">
                        ₹{item.unitCost.toLocaleString("en-IN")}
                        <span className="text-xs font-normal text-[#A3937D]">
                          {" "}
                          / {item.unit}
                        </span>
                      </p>
                      <p className="text-[11px] text-[#A3937D] tabular-nums mt-0.5">
                        Value: ₹{itemValue.toLocaleString("en-IN")}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-xs font-semibold text-[#241811] whitespace-nowrap">
                        {item.supplier}
                      </p>
                      <p className="text-[11px] text-[#A3937D] tabular-nums mt-0.5 whitespace-nowrap">
                        {item.supplierContact}
                      </p>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <InventoryStatusBadge
                        quantity={item.quantity}
                        minThreshold={item.minThreshold}
                      />
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAdjustStock(item)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                        >
                          <SlidersHorizontal size={13} />
                          <span>Adjust Stock</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          aria-label={`Edit ${item.name}`}
                          title={`Edit ${item.name}`}
                          className="p-2 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors"
                        >
                          <Pencil size={14} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(item)}
                          aria-label={`Delete ${item.name}`}
                          title={`Delete ${item.name}`}
                          className="p-2 rounded-xl border border-red-200 bg-white text-red-700 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile & Tablet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
        {items.map((item) => {
          const itemValue = Math.round(item.quantity * item.unitCost);

          return (
            <article
              key={item.id}
              className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-4 space-y-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#241811] truncate">
                      {item.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/25 text-[11px] font-semibold text-[#241811]/80 tabular-nums">
                      {item.sku}
                    </span>
                  </div>
                  <p className="text-xs text-[#A3937D] mt-0.5">
                    {item.category} · Restocked{" "}
                    {formatRestockedDate(item.lastRestocked)}
                  </p>
                </div>

                <InventoryStatusBadge
                  quantity={item.quantity}
                  minThreshold={item.minThreshold}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#F5F0E5]/75 border border-[#A3937D]/20 p-3 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                    Current / Reorder
                  </p>
                  <p className="font-semibold text-[#241811] tabular-nums mt-0.5">
                    {formatQuantity(item.quantity, item.unit)} /{" "}
                    {formatQuantity(item.minThreshold, item.unit)}
                  </p>
                  <StockLevelBar
                    quantity={item.quantity}
                    minThreshold={item.minThreshold}
                  />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#A3937D]">
                    Cost &amp; Valuation
                  </p>
                  <p className="font-semibold text-[#241811] tabular-nums mt-0.5">
                    ₹{item.unitCost.toLocaleString("en-IN")} / {item.unit}
                  </p>
                  <p className="text-[11px] text-[#A3937D] tabular-nums">
                    Total: ₹{itemValue.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="text-xs text-[#241811]/80 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[#A3937D]">Supplier: </span>
                  <span className="font-semibold">{item.supplier}</span>
                </div>
                <span className="text-[#A3937D] tabular-nums">
                  {item.supplierContact}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#A3937D]/15">
                <button
                  type="button"
                  onClick={() => onAdjustStock(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors mr-auto"
                >
                  <SlidersHorizontal size={13} />
                  <span>Adjust Stock</span>
                </button>

                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/35 bg-[#F5F0E5] hover:border-[#D99A32] hover:bg-white px-3 py-1.5 text-xs font-semibold text-[#241811] transition-colors"
                >
                  <Pencil size={13} />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white text-red-700 hover:bg-red-50 px-3 py-1.5 text-xs font-semibold transition-colors"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default InventoryTable;
