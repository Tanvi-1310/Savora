import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

import type { InventoryItem } from "../../types/inventory";

interface DeleteInventoryModalProps {
  item: InventoryItem | null;
  onClose: () => void;
  onConfirm: (id: number) => void;
}

function DeleteInventoryModal({
  item,
  onClose,
  onConfirm,
}: DeleteInventoryModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-inventory-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation dialog"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center">
          <AlertTriangle size={20} />
        </div>

        <h2
          id="delete-inventory-title"
          className="font-serif text-2xl font-semibold text-[#241811] mt-4"
        >
          Remove Ingredient from Pantry?
        </h2>

        <p className="text-sm text-[#241811]/75 mt-2 leading-relaxed">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-[#241811]">
            {item.name} ({item.sku})
          </span>{" "}
          from this session&apos;s inventory list?
        </p>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-6 pt-4 border-t border-[#A3937D]/20">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm(item.id)}
            className="px-5 py-2.5 rounded-xl bg-red-700 text-white text-sm font-semibold hover:bg-red-800 transition-colors"
          >
            Delete Ingredient
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteInventoryModal;
