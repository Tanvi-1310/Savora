import { useEffect, useState } from "react";
import { PackagePlus, Pencil, X } from "lucide-react";

import {
  getLocalDateString,
  INVENTORY_CATEGORIES,
  INVENTORY_UNITS,
  roundStockNumber,
  type InventoryItem,
  type InventoryUnit,
} from "../../types/inventory";

interface InventoryFormModalProps {
  mode: "add" | "edit";
  isOpen: boolean;
  initialItem?: InventoryItem | null;
  categories: string[];
  existingSkus: { id: number; sku: string }[];
  onClose: () => void;
  onSubmit: (data: Omit<InventoryItem, "id">) => void;
}

interface FormErrors {
  name?: string;
  sku?: string;
  category?: string;
  quantity?: string;
  minThreshold?: string;
  unitCost?: string;
  supplier?: string;
  supplierContact?: string;
  lastRestocked?: string;
}

const CUSTOM_CATEGORY_VALUE = "__custom__";

function InventoryFormModalContent({
  mode,
  initialItem,
  categories,
  existingSkus,
  onClose,
  onSubmit,
}: Omit<InventoryFormModalProps, "isOpen">) {
  const isEdit = mode === "edit" && Boolean(initialItem);
  const availableCategories = Array.from(
    new Set([...INVENTORY_CATEGORIES, ...categories])
  );
  const defaultCategory = availableCategories[0] ?? "Dairy";
  const initialHasListedCategory =
    isEdit && initialItem
      ? availableCategories.includes(initialItem.category)
      : true;

  const [name, setName] = useState(
    isEdit && initialItem ? initialItem.name : ""
  );
  const [sku, setSku] = useState(isEdit && initialItem ? initialItem.sku : "");
  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (!isEdit || !initialItem) return defaultCategory;
    return initialHasListedCategory
      ? initialItem.category
      : CUSTOM_CATEGORY_VALUE;
  });
  const [customCategory, setCustomCategory] = useState(() => {
    if (!isEdit || !initialItem || initialHasListedCategory) return "";
    return initialItem.category;
  });
  const [quantity, setQuantity] = useState(
    isEdit && initialItem ? String(initialItem.quantity) : ""
  );
  const [unit, setUnit] = useState<InventoryUnit>(
    isEdit && initialItem ? initialItem.unit : "kg"
  );
  const [minThreshold, setMinThreshold] = useState(
    isEdit && initialItem ? String(initialItem.minThreshold) : ""
  );
  const [unitCost, setUnitCost] = useState(
    isEdit && initialItem ? String(initialItem.unitCost) : ""
  );
  const [supplier, setSupplier] = useState(
    isEdit && initialItem ? initialItem.supplier : ""
  );
  const [supplierContact, setSupplierContact] = useState(
    isEdit && initialItem ? initialItem.supplierContact : ""
  );
  const [lastRestocked, setLastRestocked] = useState(
    isEdit && initialItem ? initialItem.lastRestocked : getLocalDateString(0)
  );
  const [notes, setNotes] = useState(
    isEdit && initialItem ? initialItem.notes ?? "" : ""
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const resolvedCategory =
    selectedCategory === CUSTOM_CATEGORY_VALUE
      ? customCategory.trim()
      : selectedCategory;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;

    const nextErrors: FormErrors = {};
    const normalizedSku = sku.trim().toUpperCase();

    if (name.trim().length < 2) {
      nextErrors.name = "Ingredient name must be at least 2 characters.";
    }

    if (!normalizedSku) {
      nextErrors.sku = "SKU is required (e.g. ING-115).";
    } else {
      const skuConflict = existingSkus.some(
        (entry) =>
          entry.sku.trim().toUpperCase() === normalizedSku &&
          (!isEdit || entry.id !== initialItem?.id)
      );
      if (skuConflict) {
        nextErrors.sku = "This SKU is already assigned to another ingredient.";
      }
    }

    if (!resolvedCategory) {
      nextErrors.category = "Please select or enter a category.";
    }

    const parsedQuantity = Number(quantity);
    if (
      quantity.trim() === "" ||
      !Number.isFinite(parsedQuantity) ||
      parsedQuantity < 0
    ) {
      nextErrors.quantity = "Enter a valid non-negative quantity.";
    }

    const parsedThreshold = Number(minThreshold);
    if (
      minThreshold.trim() === "" ||
      !Number.isFinite(parsedThreshold) ||
      parsedThreshold < 0
    ) {
      nextErrors.minThreshold = "Enter a non-negative minimum threshold.";
    }

    const parsedUnitCost = Number(unitCost);
    if (
      unitCost.trim() === "" ||
      !Number.isFinite(parsedUnitCost) ||
      parsedUnitCost < 0
    ) {
      nextErrors.unitCost = "Enter a valid non-negative unit cost.";
    }

    if (supplier.trim().length < 2) {
      nextErrors.supplier = "Supplier name is required.";
    }

    const contactDigits = supplierContact.replace(/[\s\-()+]/g, "");
    if (!/^\d{8,15}$/.test(contactDigits)) {
      nextErrors.supplierContact =
        "Enter a valid supplier phone number (8 to 15 digits).";
    }

    if (!lastRestocked) {
      nextErrors.lastRestocked = "Select the last restocked date.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    onSubmit({
      sku: normalizedSku,
      name: name.trim(),
      category: resolvedCategory,
      quantity: roundStockNumber(parsedQuantity),
      unit,
      minThreshold: roundStockNumber(parsedThreshold),
      unitCost: roundStockNumber(parsedUnitCost),
      supplier: supplier.trim(),
      supplierContact: supplierContact.trim(),
      lastRestocked,
      notes: notes.trim() || undefined,
    });
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inventory-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ingredient modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-[#A3937D]/20 pr-10">
          <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
            {isEdit ? <Pencil size={17} /> : <PackagePlus size={18} />}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D99A32]">
              {isEdit ? "Update Pantry Record" : "New Pantry Entry"}
            </p>
            <h2
              id="inventory-form-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] leading-tight"
            >
              {isEdit ? "Edit Ingredient" : "Add Ingredient"}
            </h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Name & SKU */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="inv-name"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Ingredient Name *
              </label>
              <input
                id="inv-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="e.g. Organic Paneer"
                className={`${inputClass} ${errors.name ? "border-red-600" : ""}`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-700">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-sku"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                SKU *
              </label>
              <input
                id="inv-sku"
                type="text"
                value={sku}
                onChange={(e) => {
                  setSku(e.target.value);
                  setErrors((prev) => ({ ...prev, sku: undefined }));
                }}
                placeholder="ING-115"
                className={`${inputClass} uppercase tabular-nums ${
                  errors.sku ? "border-red-600" : ""
                }`}
              />
              {errors.sku && (
                <p className="mt-1 text-xs text-red-700">{errors.sku}</p>
              )}
            </div>
          </div>

          {/* Category & Custom Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="inv-category"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Category *
              </label>
              <select
                id="inv-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className={`${inputClass} cursor-pointer`}
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value={CUSTOM_CATEGORY_VALUE}>+ Custom Category</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="inv-restocked"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Last Restocked Date *
              </label>
              <input
                id="inv-restocked"
                type="date"
                value={lastRestocked}
                onChange={(e) => {
                  setLastRestocked(e.target.value);
                  setErrors((prev) => ({ ...prev, lastRestocked: undefined }));
                }}
                className={`${inputClass} ${
                  errors.lastRestocked ? "border-red-600" : ""
                }`}
              />
              {errors.lastRestocked && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.lastRestocked}
                </p>
              )}
            </div>
          </div>

          {selectedCategory === CUSTOM_CATEGORY_VALUE && (
            <div>
              <label
                htmlFor="inv-custom-category"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Custom Category Name *
              </label>
              <input
                id="inv-custom-category"
                type="text"
                value={customCategory}
                onChange={(e) => {
                  setCustomCategory(e.target.value);
                  setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                placeholder="e.g. Seafood & Specialty"
                className={`${inputClass} ${
                  errors.category ? "border-red-600" : ""
                }`}
              />
              {errors.category && (
                <p className="mt-1 text-xs text-red-700">{errors.category}</p>
              )}
            </div>
          )}

          {/* Quantity, Unit, Threshold & Unit Cost */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="inv-quantity"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Quantity *
              </label>
              <input
                id="inv-quantity"
                type="number"
                min={0}
                step="any"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setErrors((prev) => ({ ...prev, quantity: undefined }));
                }}
                placeholder="0"
                className={`${inputClass} tabular-nums ${
                  errors.quantity ? "border-red-600" : ""
                }`}
              />
              {errors.quantity && (
                <p className="mt-1 text-xs text-red-700">{errors.quantity}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-unit"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Unit *
              </label>
              <select
                id="inv-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as InventoryUnit)}
                className={`${inputClass} cursor-pointer`}
              >
                {INVENTORY_UNITS.map((unitOpt) => (
                  <option key={unitOpt} value={unitOpt}>
                    {unitOpt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inv-threshold"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Min Threshold *
              </label>
              <input
                id="inv-threshold"
                type="number"
                min={0}
                step="any"
                value={minThreshold}
                onChange={(e) => {
                  setMinThreshold(e.target.value);
                  setErrors((prev) => ({ ...prev, minThreshold: undefined }));
                }}
                placeholder="5"
                className={`${inputClass} tabular-nums ${
                  errors.minThreshold ? "border-red-600" : ""
                }`}
              />
              {errors.minThreshold && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.minThreshold}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-unitCost"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Unit Cost (₹) *
              </label>
              <input
                id="inv-unitCost"
                type="number"
                min={0}
                step="any"
                value={unitCost}
                onChange={(e) => {
                  setUnitCost(e.target.value);
                  setErrors((prev) => ({ ...prev, unitCost: undefined }));
                }}
                placeholder="120"
                className={`${inputClass} tabular-nums ${
                  errors.unitCost ? "border-red-600" : ""
                }`}
              />
              {errors.unitCost && (
                <p className="mt-1 text-xs text-red-700">{errors.unitCost}</p>
              )}
            </div>
          </div>

          {/* Supplier Name & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="inv-supplier"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Supplier Name *
              </label>
              <input
                id="inv-supplier"
                type="text"
                value={supplier}
                onChange={(e) => {
                  setSupplier(e.target.value);
                  setErrors((prev) => ({ ...prev, supplier: undefined }));
                }}
                placeholder="e.g. Sahyadri Dairy Co."
                className={`${inputClass} ${
                  errors.supplier ? "border-red-600" : ""
                }`}
              />
              {errors.supplier && (
                <p className="mt-1 text-xs text-red-700">{errors.supplier}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-supplierContact"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Supplier Contact *
              </label>
              <input
                id="inv-supplierContact"
                type="tel"
                value={supplierContact}
                onChange={(e) => {
                  setSupplierContact(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    supplierContact: undefined,
                  }));
                }}
                placeholder="e.g. +91 98201 31011"
                className={`${inputClass} tabular-nums ${
                  errors.supplierContact ? "border-red-600" : ""
                }`}
              />
              {errors.supplierContact && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.supplierContact}
                </p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="inv-notes"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
            >
              Notes (Optional)
            </label>
            <textarea
              id="inv-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Storage location, batch notes, or procurement guidance..."
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitted}
              className="px-6 py-2.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] disabled:opacity-60 text-[#241811] text-sm font-semibold transition-colors shadow-sm"
            >
              {isEdit ? "Save Changes" : "Add Ingredient"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function InventoryFormModal({
  mode,
  isOpen,
  initialItem,
  categories,
  existingSkus,
  onClose,
  onSubmit,
}: InventoryFormModalProps) {
  if (!isOpen) return null;
  if (mode === "edit" && !initialItem) return null;

  return (
    <InventoryFormModalContent
      key={mode === "edit" && initialItem ? `edit-${initialItem.id}` : "add"}
      mode={mode}
      initialItem={initialItem}
      categories={categories}
      existingSkus={existingSkus}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

export default InventoryFormModal;
