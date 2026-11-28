import { Pencil, Trash2 } from "lucide-react";

interface ActionButtonsProps {
  onEdit: () => void;
  onDelete: () => void;
  dishName?: string;
}

function ActionButtons({ onEdit, onDelete, dishName }: ActionButtonsProps) {
  const target = dishName ?? "dish";

  return (
    <div className="inline-flex items-center justify-end gap-1.5">
      <button
        type="button"
        aria-label={`Edit ${target}`}
        title={`Edit ${target}`}
        onClick={onEdit}
        className="p-2 rounded-lg text-[#241811]/75 hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
      >
        <Pencil size={16} />
      </button>

      <button
        type="button"
        aria-label={`Delete ${target}`}
        title={`Delete ${target}`}
        onClick={onDelete}
        className="p-2 rounded-lg text-[#A3937D] hover:text-red-700 hover:bg-red-50 transition-colors"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default ActionButtons;
