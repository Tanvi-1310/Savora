import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

import StatusBadge from "./StatusBadge";
import ActionButtons from "./ActionButtons";
import type { Dish } from "../../types/menu";

interface MenuRowProps {
  item: Dish;
  onEdit: (dish: Dish) => void;
  onDelete: (dish: Dish) => void;
  onToggleAvailability: (id: number) => void;
}

function DishThumbnail({ image, name }: { image: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image) && !failed;

  return (
    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#241811] border border-[#A3937D]/25 flex items-center justify-center shrink-0">
      {showImage ? (
        <img
          src={image}
          alt={name}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      ) : (
        <UtensilsCrossed size={18} className="text-[#D99A32]" />
      )}
    </div>
  );
}

function MenuRow({
  item,
  onEdit,
  onDelete,
  onToggleAvailability,
}: MenuRowProps) {
  return (
    <tr className="border-b border-[#A3937D]/15 last:border-none hover:bg-[#F5F0E5]/55 transition-colors">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3.5 min-w-[220px]">
          <DishThumbnail image={item.image} name={item.name} />

          <div className="min-w-0">
            <p className="font-semibold text-sm text-[#241811] truncate">
              {item.name}
            </p>
            <p className="text-xs text-[#241811]/65 truncate max-w-[240px] sm:max-w-[300px] mt-0.5">
              {item.description || `${item.category} dish`}
            </p>
          </div>
        </div>
      </td>

      <td className="px-5 py-3.5 whitespace-nowrap">
        <span className="inline-block px-2.5 py-1 rounded-full bg-[#F5F0E5] border border-[#A3937D]/25 text-xs font-medium text-[#241811]">
          {item.category}
        </span>
      </td>

      <td className="px-5 py-3.5 whitespace-nowrap font-semibold text-sm text-[#241811] tabular-nums">
        ₹{item.price}
      </td>

      <td className="px-5 py-3.5 whitespace-nowrap">
        <StatusBadge
          available={item.available}
          dishName={item.name}
          onToggle={() => onToggleAvailability(item.id)}
        />
      </td>

      <td className="px-5 py-3.5 whitespace-nowrap text-right">
        <ActionButtons
          dishName={item.name}
          onEdit={() => onEdit(item)}
          onDelete={() => onDelete(item)}
        />
      </td>
    </tr>
  );
}

export default MenuRow;
