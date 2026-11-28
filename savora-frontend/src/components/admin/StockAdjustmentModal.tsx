import { useEffect, useState } from "react";
import {
  ArrowRight,
  History,
  SlidersHorizontal,
  X,
} from "lucide-react";

import InventoryStatusBadge from "./InventoryStatusBadge";
import {
  formatQuantity,
  roundStockNumber,
  type InventoryItem,
  type StockAdjustmentEntry,
} from "../../types/inventory";

export type AdjustmentType = "restock" | "usage" | "wastage" | "correction";

export interface StockAdjustmentSubmitPayload {
  itemId: number;
  type: AdjustmentType;
  newQty: number;
  delta: number;
  reason: string;
}

interface StockAdjustmentModalProps {
  item: InventoryItem | null;
  history: StockAdjustmentEntry[];
  onClose: () => void;
  onConfirmAdjustment: (payload: StockAdjustmentSubmitPayload) => void;
}

const adjustmentTypes: {
  value: AdjustmentType;
  label: string;
  hint: string;
}[] = [
  { value: "restock", label: "Restock (+)", hint: "Add incoming delivery" },
  { value: "usage", label: "Record Usage (-)", hint: "Kitchen prep deduction" },
  {
    value: "wastage",
    label: "Record Wastage (-)",
    hint: "Spoilage or trim loss",
  },
  {
    value: "correction",
    label: "Correction (=)",
    hint: "Set exact audited count",
  },
];

const defaultReasons: Record<AdjustmentType, string> = {
  restock: "Supplier restock delivery",
  usage: "Kitchen prep usage",
  wastage: "Spoilage or prep trim wastage",
  correction: "Manual pantry stock count correction",
};

function StockAdjustmentModalContent({
  item,
  history,
  onClose,
  onConfirmAdjustment,
}: {
  item: InventoryItem;
  history: StockAdjustmentEntry[];
  onClose: () => void;
  onConfirmAdjustment: (payload: StockAdjustmentSubmitPayload) => void;
}) {
  const [activeTab, setActiveTab] = useState<"adjust" | "history">("adjust");
  const [adjustmentType, setAdjustmentType] =
    useState<AdjustmentType>("restock");
  const [amountInput, setAmountInput] = useState("");
  const [reason, setReason] = useState(defaultReasons.restock);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const itemHistory = history.filter((entry) => entry.itemId === item.id);

  const parsedInput = Number(amountInput);
  const hasNumericInput =
    amountInput.trim() !== "" && Number.isFinite(parsedInput);

  let projectedQty = item.quantity;
  if (hasNumericInput) {
    if (adjustmentType === "restock") {
      projectedQty = roundStockNumber(item.quantity + parsedInput);
    } else if (adjustmentType === "usage" || adjustmentType === "wastage") {
      projectedQty = roundStockNumber(item.quantity - parsedInput);
    } else {
      projectedQty = roundStockNumber(parsedInput);
    }
  }

  const delta = roundStockNumber(projectedQty - item.quantity);

  const handleTypeChange = (nextType: AdjustmentType) => {
    const prevDefault = defaultReasons[adjustmentType];
    setAdjustmentType(nextType);
    if (!reason.trim() || reason === prevDefault) {
      setReason(defaultReasons[nextType]);
    }
    if (nextType === "correction" && !amountInput.trim()) {
      setAmountInput(String(item.quantity));
    }
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;

    if (!hasNumericInput) {
      setError("Please enter a valid numeric quantity.");
      return;
    }

    if (adjustmentType !== "correction" && parsedInput <= 0) {
      setError("Adjustment quantity must be greater than zero.");
      return;
    }

    if (adjustmentType === "correction" && parsedInput < 0) {
      setError("Corrected quantity cannot be negative.");
      return;
    }

    if (projectedQty < 0) {
      setError(
        `Stock cannot drop below 0 ${item.unit}. Maximum deduction is ${formatQuantity(
          item.quantity,
          item.unit
        )}.`
      );
      return;
    }

    if (delta === 0) {
      setError("Projected stock matches current stock; enter a changed count.");
      return;
    }

    if (reason.trim().length < 3) {
      setError("Please provide a short reason for the stock log.");
      return;
    }

    const typeTitle =
      adjustmentType === "restock"
        ? "Restock"
        : adjustmentType === "usage"
        ? "Record Usage"
        : adjustmentType === "wastage"
        ? "Record Wastage"
        : "Correction";

    const fullReason = notes.trim()
      ? `${typeTitle} · ${reason.trim()} (${notes.trim()})`
      : `${typeTitle} · ${reason.trim()}`;

    setSubmitted(true);
    onConfirmAdjustment({
      itemId: item.id,
      type: adjustmentType,
      newQty: projectedQty,
      delta,
      reason: fullReason,
    });
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stock-adjustment-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close stock adjustment modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="pb-5 border-b border-[#A3937D]/20 pr-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2 py-0.5 rounded-md bg-[#F5F0E5] border border-[#A3937D]/30 text-[11px] font-semibold text-[#241811] tabular-nums">
              {item.sku}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
              Session Demo Stock Control
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2
              id="stock-adjustment-title"
              className="font-serif text-3xl font-semibold text-[#241811]"
            >
              {item.name}
            </h2>
            <InventoryStatusBadge
              quantity={item.quantity}
              minThreshold={item.minThreshold}
            />
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="mt-4 inline-flex rounded-xl bg-[#F5F0E5] border border-[#A3937D]/30 p-1">
          <button
            type="button"
            onClick={() => setActiveTab("adjust")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === "adjust"
                ? "bg-[#241811] text-[#F5F0E5]"
                : "text-[#241811]/75 hover:text-[#241811]"
            }`}
          >
            <SlidersHorizontal size={13} />
            <span>Adjust Stock</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === "history"
                ? "bg-[#241811] text-[#F5F0E5]"
                : "text-[#241811]/75 hover:text-[#241811]"
            }`}
          >
            <History size={13} />
            <span>History ({itemHistory.length})</span>
          </button>
        </div>

        {activeTab === "adjust" ? (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
            {/* Current vs Projected Stock Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/25 p-4">
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Current Session Stock
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-xl font-bold text-[#241811] tabular-nums">
                    {formatQuantity(item.quantity, item.unit)}
                  </span>
                  <InventoryStatusBadge
                    quantity={item.quantity}
                    minThreshold={item.minThreshold}
                  />
                </div>
                <p className="text-[11px] text-[#A3937D] mt-1.5 tabular-nums">
                  Reorder threshold:{" "}
                  {formatQuantity(item.minThreshold, item.unit)}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#A3937D]/30 p-4">
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#A3937D]">
                  Projected After Save
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span
                    className={`text-xl font-bold tabular-nums ${
                      projectedQty < 0 ? "text-red-700" : "text-[#241811]"
                    }`}
                  >
                    {projectedQty < 0
                      ? `${projectedQty} ${item.unit} (Invalid)`
                      : formatQuantity(projectedQty, item.unit)}
                  </span>
                  {projectedQty >= 0 && (
                    <InventoryStatusBadge
                      quantity={projectedQty}
                      minThreshold={item.minThreshold}
                    />
                  )}
                </div>
                <p className="text-[11px] text-[#A3937D] mt-1.5 tabular-nums">
                  Net change:{" "}
                  <span className="font-semibold text-[#241811]">
                    {delta > 0 ? `+${delta}` : delta} {item.unit}
                  </span>
                </p>
              </div>
            </div>

            {/* Adjustment Type Selector */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-2">
                Adjustment Type *
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {adjustmentTypes.map((typeOption) => {
                  const selected = adjustmentType === typeOption.value;
                  return (
                    <button
                      key={typeOption.value}
                      type="button"
                      onClick={() => handleTypeChange(typeOption.value)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
                          : "bg-[#F5F0E5]/70 text-[#241811] border-[#A3937D]/30 hover:border-[#D99A32]"
                      }`}
                    >
                      <span className="block text-xs font-semibold">
                        {typeOption.label}
                      </span>
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          selected ? "text-[#F5F0E5]/70" : "text-[#A3937D]"
                        }`}
                      >
                        {typeOption.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Reason */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="adj-quantity"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
                >
                  {adjustmentType === "correction"
                    ? `Corrected Qty (${item.unit}) *`
                    : `Quantity (${item.unit}) *`}
                </label>
                <input
                  id="adj-quantity"
                  type="number"
                  min={0}
                  step="any"
                  value={amountInput}
                  onChange={(e) => {
                    setAmountInput(e.target.value);
                    setError(null);
                  }}
                  placeholder={adjustmentType === "correction" ? "0" : "1"}
                  className={`${inputClass} tabular-nums`}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="adj-reason"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
                >
                  Reason *
                </label>
                <input
                  id="adj-reason"
                  type="text"
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    setError(null);
                  }}
                  placeholder="Enter reason for adjustment..."
                  className={inputClass}
                />
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="adj-notes"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Optional Notes
              </label>
              <textarea
                id="adj-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Invoice reference, shift lead, or prep batch details..."
                className={`${inputClass} resize-none`}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                {error}
              </p>
            )}

            <p className="text-[11px] text-[#A3937D]">
              Session-only update: restocks automatically refresh last restocked
              date. Sample starting data does not sync to orders or external
              suppliers.
            </p>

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
                Save Adjustment
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A3937D]">
              <span>
                Session &amp; sample adjustment log for{" "}
                <span className="font-semibold text-[#241811]">
                  {item.name}
                </span>
              </span>
              <span className="tabular-nums">
                {itemHistory.length}{" "}
                {itemHistory.length === 1 ? "entry" : "entries"}
              </span>
            </div>

            {itemHistory.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#A3937D]/25 p-8 text-center">
                <p className="text-sm font-semibold text-[#241811]">
                  No adjustments recorded yet
                </p>
                <p className="text-xs text-[#A3937D] mt-1">
                  Starting quantity is sample demo stock. Any restock, usage,
                  wastage, or correction you log in this session will appear
                  here.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-[#A3937D]/25 divide-y divide-[#A3937D]/15 max-h-72 overflow-y-auto">
                {itemHistory.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 flex items-start justify-between gap-4 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-[#241811]">
                        {entry.reason}
                      </p>
                      <p className="text-[#A3937D] mt-1 tabular-nums inline-flex items-center gap-1.5">
                        <span>
                          {formatQuantity(entry.previousQty, entry.unit)}
                        </span>
                        <ArrowRight size={12} />
                        <span className="font-semibold text-[#241811]">
                          {formatQuantity(entry.newQty, entry.unit)}
                        </span>
                        <span>· {entry.timestamp}</span>
                      </p>
                    </div>

                    <span
                      className={`shrink-0 px-2.5 py-1 rounded-full font-semibold tabular-nums border ${
                        entry.delta > 0
                          ? "bg-[#A5A68C]/25 text-[#241811] border-[#A5A68C]/55"
                          : "bg-[#D99A32]/15 text-[#241811] border-[#D99A32]/45"
                      }`}
                    >
                      {entry.delta > 0 ? `+${entry.delta}` : entry.delta}{" "}
                      {entry.unit}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-[#A3937D]/20 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab("adjust")}
                className="px-5 py-2.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-sm font-semibold transition-colors"
              >
                New Adjustment
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StockAdjustmentModal({
  item,
  history,
  onClose,
  onConfirmAdjustment,
}: StockAdjustmentModalProps) {
  if (!item) return null;

  return (
    <StockAdjustmentModalContent
      key={`${item.id}-${item.quantity}`}
      item={item}
      history={history}
      onClose={onClose}
      onConfirmAdjustment={onConfirmAdjustment}
    />
  );
}

export default StockAdjustmentModal;
