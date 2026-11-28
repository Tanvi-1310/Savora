import { useEffect } from "react";
import { RotateCcw, X } from "lucide-react";

interface ResetSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function ResetSettingsModal({
  isOpen,
  onClose,
  onConfirm,
}: ResetSettingsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-settings-title"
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

        <div className="w-11 h-11 rounded-2xl bg-[#D99A32]/15 border border-[#D99A32]/40 text-[#D99A32] flex items-center justify-center">
          <RotateCcw size={20} />
        </div>

        <h2
          id="reset-settings-title"
          className="font-serif text-2xl font-semibold text-[#241811] mt-4"
        >
          Reset All Settings to Defaults?
        </h2>

        <p className="text-sm text-[#241811]/75 mt-2 leading-relaxed">
          This will discard any unsaved edits and restore all five settings
          sections to their default Savora session demo values.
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
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-[#241811] text-[#F5F0E5] text-sm font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
          >
            Reset Defaults
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResetSettingsModal;
