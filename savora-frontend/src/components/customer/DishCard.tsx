import { useState } from "react";
import {
  CakeSlice,
  Coffee,
  Flame,
  Minus,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import type { Dish } from "../../types/menu";

interface DishCardProps {
  dish: Dish;
  quantity?: number;
  onAdd?: (dish: Dish) => void;
  onDecrement?: (dish: Dish) => void;
}

function CategoryIcon({ category }: { category: string }) {
  const normalized = category.toLowerCase();
  if (normalized.includes("dessert")) return <CakeSlice size={32} />;
  if (normalized.includes("breakfast") || normalized.includes("beverage")) {
    return <Coffee size={32} />;
  }
  if (normalized.includes("rice") || normalized.includes("starter")) {
    return <Flame size={32} />;
  }
  return <UtensilsCrossed size={32} />;
}

function DishCard({
  dish,
  quantity = 0,
  onAdd,
  onDecrement,
}: DishCardProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(dish.image) && !imageError;

  return (
    <article className="group relative mt-16 sm:mt-20 flex flex-col rounded-2xl bg-[#FAF7F0]/75 backdrop-blur-sm border border-[#A3937D]/25 px-6 sm:px-7 pb-7 pt-24 sm:pt-28 shadow-[0_12px_32px_-12px_rgba(36,24,17,0.12)] hover:shadow-[0_20px_44px_-12px_rgba(36,24,17,0.2)] hover:border-[#D99A32]/55 transition-all duration-300">
      {/* Floating Circular Dish Photograph Overlapping Upper Card Edge */}
      <div className="absolute -top-16 sm:-top-20 left-1/2 -translate-x-1/2 w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1.5 bg-[#FAF7F0] border border-[#A3937D]/30 shadow-[0_18px_36px_-10px_rgba(36,24,17,0.35)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-[#241811] flex items-center justify-center">
          {showImage ? (
            <img
              src={dish.image}
              alt={`${dish.name} — ${dish.category}`}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#241811] via-[#2F2017] to-[#1A110B] text-[#D99A32]">
              <CategoryIcon category={dish.category} />
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em]">
            <span className="text-[#A5A68C] font-semibold">
              {dish.category}
            </span>
            <span
              className={
                dish.available ? "text-[#A5A68C]" : "text-[#A3937D]"
              }
            >
              {dish.available ? "Available" : "Unavailable"}
            </span>
          </div>

          <h3 className="font-editorial text-[1.4rem] sm:text-[1.5rem] font-semibold tracking-[-0.015em] text-[#241811] mt-2 leading-snug">
            {dish.name}
          </h3>

          <p className="text-sm text-[#241811]/70 mt-2.5 leading-relaxed">
            {dish.description ||
              `${dish.category} selection prepared fresh in the Savora kitchen.`}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#A3937D]/20 flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-[#241811] whitespace-nowrap">
            ₹{dish.price}
          </span>

          {onAdd && (
            <div>
              {!dish.available ? (
                <span className="inline-block px-3.5 py-1.5 rounded-full border border-[#A3937D]/30 text-[11px] uppercase tracking-[0.14em] text-[#A3937D]">
                  Sold Out
                </span>
              ) : quantity > 0 && onDecrement ? (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#241811] text-[#F5F0E5] px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => onDecrement(dish)}
                    aria-label={`Remove one ${dish.name}`}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#35241A] text-[#D99A32] transition-colors"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="min-w-[1.25rem] text-center text-xs font-semibold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => onAdd(dish)}
                    aria-label={`Add one more ${dish.name}`}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#35241A] text-[#D99A32] transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onAdd(dish)}
                  className="px-4 py-1.5 rounded-full bg-[#D99A32] text-[#241811] text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-[#C28624] transition-colors"
                >
                  Add
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default DishCard;
