import { useEffect, useState } from "react";
import { Upload, UtensilsCrossed, X } from "lucide-react";

import type { Dish } from "../../types/menu";

interface DishFormModalProps {
  mode: "add" | "edit";
  isOpen: boolean;
  initialDish?: Dish | null;
  categories: string[];
  onClose: () => void;
  onSubmit: (data: Omit<Dish, "id">) => void;
}

interface FormErrors {
  name?: string;
  category?: string;
  price?: string;
}

const CUSTOM_CATEGORY_VALUE = "__custom__";

interface DishFormModalContentProps {
  mode: "add" | "edit";
  initialDish?: Dish | null;
  categories: string[];
  onClose: () => void;
  onSubmit: (data: Omit<Dish, "id">) => void;
}

function DishFormModalContent({
  mode,
  initialDish,
  categories,
  onClose,
  onSubmit,
}: DishFormModalContentProps) {
  const defaultCategory = categories[0] ?? "Main Course";
  const isEdit = mode === "edit" && Boolean(initialDish);
  const initialHasListedCategory =
    isEdit && initialDish ? categories.includes(initialDish.category) : true;

  const [name, setName] = useState(
    isEdit && initialDish ? initialDish.name : ""
  );
  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (!isEdit || !initialDish) return defaultCategory;
    return initialHasListedCategory
      ? initialDish.category
      : CUSTOM_CATEGORY_VALUE;
  });
  const [customCategory, setCustomCategory] = useState(() => {
    if (!isEdit || !initialDish || initialHasListedCategory) return "";
    return initialDish.category;
  });
  const [price, setPrice] = useState(
    isEdit && initialDish ? String(initialDish.price) : ""
  );
  const [description, setDescription] = useState(
    isEdit && initialDish ? initialDish.description ?? "" : ""
  );
  const [image, setImage] = useState(
    isEdit && initialDish ? initialDish.image ?? "" : ""
  );
  const [available, setAvailable] = useState(
    isEdit && initialDish ? initialDish.available : true
  );
  const [errors, setErrors] = useState<FormErrors>({});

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Dish name must be at least 2 characters.";
    }
    if (!resolvedCategory) {
      nextErrors.category = "Please select or enter a category.";
    }
    const numericPrice = Number(price);
    if (!price || Number.isNaN(numericPrice) || numericPrice <= 0) {
      nextErrors.price = "Please enter a valid price greater than 0.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      name: name.trim(),
      category: resolvedCategory,
      price: Math.round(numericPrice),
      description: description.trim() || undefined,
      image: image.trim(),
      available,
    });
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/75 border border-[#A3937D]/40 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="pb-4 mb-6 border-b border-[#A3937D]/20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#D99A32] font-semibold">
            {mode === "add" ? "New Catalog Entry" : "Update Catalog Entry"}
          </p>
          <h2
            id="dish-modal-title"
            className="font-serif text-3xl font-semibold text-[#241811] mt-1"
          >
            {mode === "add" ? "Add New Dish" : "Edit Dish"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="dish-name"
              className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-1.5"
            >
              Dish Name <span className="text-[#D99A32]">*</span>
            </label>
            <input
              id="dish-name"
              type="text"
              placeholder="e.g. Paneer Tikka"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              className={`${inputClass} ${errors.name ? "border-red-600" : ""}`}
              required
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="dish-category"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-1.5"
              >
                Category <span className="text-[#D99A32]">*</span>
              </label>
              <select
                id="dish-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className={`${inputClass} cursor-pointer`}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value={CUSTOM_CATEGORY_VALUE}>+ Custom Category</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="dish-price"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-1.5"
              >
                Price (₹) <span className="text-[#D99A32]">*</span>
              </label>
              <input
                id="dish-price"
                type="number"
                min={1}
                step="1"
                placeholder="249"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  setErrors((prev) => ({ ...prev, price: undefined }));
                }}
                aria-invalid={Boolean(errors.price)}
                className={`${inputClass} tabular-nums ${
                  errors.price ? "border-red-600" : ""
                }`}
                required
              />
              {errors.price && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.price}
                </p>
              )}
            </div>
          </div>

          {selectedCategory === CUSTOM_CATEGORY_VALUE && (
            <div>
              <label
                htmlFor="dish-custom-category"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-1.5"
              >
                Custom Category Name <span className="text-[#D99A32]">*</span>
              </label>
              <input
                id="dish-custom-category"
                type="text"
                placeholder="e.g. Tandoor Specials"
                value={customCategory}
                onChange={(e) => {
                  setCustomCategory(e.target.value);
                  setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className={`${inputClass} ${
                  errors.category ? "border-red-600" : ""
                }`}
              />
              {errors.category && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.category}
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="dish-description"
              className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-1.5"
            >
              Description
            </label>
            <textarea
              id="dish-description"
              rows={3}
              placeholder="Short culinary description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div>
            <label
              htmlFor="dish-image"
              className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-1.5"
            >
              Image Path or Upload
            </label>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#241811] border border-[#A3937D]/30 flex items-center justify-center shrink-0">
                {image ? (
                  <img
                    src={image}
                    alt={name || "Dish preview"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UtensilsCrossed size={18} className="text-[#D99A32]" />
                )}
              </div>

              <input
                id="dish-image"
                type="text"
                placeholder="/images/dishes/dish-name.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className={inputClass}
              />

              <label
                htmlFor="dish-image-file"
                title="Choose local image file"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3937D]/40 bg-[#F5F0E5] px-3 py-2.5 text-xs font-semibold text-[#241811] hover:border-[#D99A32] cursor-pointer shrink-0 transition-colors"
              >
                <Upload size={14} />
                <span className="hidden sm:inline">Upload</span>
              </label>
              <input
                id="dish-image-file"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
              className="w-4 h-4 rounded accent-[#D99A32]"
            />
            <span className="text-sm font-medium text-[#241811]">
              Available for ordering
            </span>
          </label>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-5 border-t border-[#A3937D]/20">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#D99A32] text-[#241811] text-sm font-semibold hover:bg-[#C28624] transition-colors shadow-sm"
            >
              {mode === "add" ? "Save Dish" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DishFormModal({
  mode,
  isOpen,
  initialDish,
  categories,
  onClose,
  onSubmit,
}: DishFormModalProps) {
  if (!isOpen) return null;
  if (mode === "edit" && !initialDish) return null;

  return (
    <DishFormModalContent
      key={mode === "edit" && initialDish ? `edit-${initialDish.id}` : "add"}
      mode={mode}
      initialDish={initialDish}
      categories={categories}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

export default DishFormModal;
