import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { useCart } from "../../context/cartContextObject";

interface NavbarCartMenuProps {
  onOpen?: () => void;
}

function NavbarCartMenu({ onOpen }: NavbarCartMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    items,
    totalItems,
    subtotal,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next && onOpen) onOpen();
      return next;
    });
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={handleToggle}
        aria-label={`Open cart (${totalItems} ${
          totalItems === 1 ? "item" : "items"
        })`}
        aria-expanded={open}
        className="relative p-2 rounded-full border border-[#A3937D]/30 text-[#F5F0E5] hover:border-[#D99A32] hover:text-[#D99A32] transition-colors"
      >
        <ShoppingBag size={18} />
        {totalItems > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[1.2rem] h-[1.2rem] px-1 rounded-full bg-[#D99A32] text-[#241811] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm">
            {totalItems}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Session cart summary"
          className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl z-50 overflow-hidden"
        >
          <div className="px-4 py-3 bg-[#241811] text-[#F5F0E5] flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#D99A32] font-semibold">
                Session Tasting Cart
              </p>
              <p className="text-sm font-serif">
                {totalItems} {totalItems === 1 ? "dish" : "dishes"} selected
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close cart summary"
              className="p-1.5 rounded-full text-[#A3937D] hover:text-[#F5F0E5] hover:bg-[#35241A] transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="p-6 text-center space-y-3">
              <p className="font-serif text-xl font-medium text-[#241811]">
                Your cart is empty
              </p>
              <p className="text-xs text-[#241811]/65 leading-relaxed">
                Explore seasonal plates on our menu to begin building your
                order.
              </p>
              <Link
                to="/menu"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#C28624] transition-colors"
              >
                Explore Menu
              </Link>
            </div>
          ) : (
            <div>
              <div className="max-h-64 overflow-y-auto divide-y divide-[#A3937D]/20">
                {items.map(({ dish, quantity }) => (
                  <div
                    key={dish.id}
                    className="px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#241811] truncate">
                        {dish.name}
                      </p>
                      <p className="text-xs text-[#A3937D] tabular-nums">
                        ₹{dish.price} × {quantity} = ₹{dish.price * quantity}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="inline-flex items-center gap-1 rounded-full bg-[#F5F0E5] border border-[#A3937D]/30 px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => decrementItem(dish.id)}
                          aria-label={`Decrease ${dish.name} quantity`}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#241811] hover:bg-[#241811] hover:text-[#D99A32] transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="min-w-[1.1rem] text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => incrementItem(dish.id)}
                          aria-label={`Increase ${dish.name} quantity`}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#241811] hover:bg-[#241811] hover:text-[#D99A32] transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(dish.id)}
                        aria-label={`Remove ${dish.name}`}
                        className="p-1.5 rounded-full text-[#A3937D] hover:text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-4 py-3.5 bg-[#F5F0E5] border-t border-[#A3937D]/25 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#241811]/75 font-medium">
                    Subtotal
                  </span>
                  <span className="font-bold text-[#241811] tabular-nums">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="px-3.5 py-2 rounded-full border border-[#A3937D]/45 text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/80 hover:border-[#241811] hover:text-[#241811] transition-colors"
                  >
                    Clear
                  </button>

                  <Link
                    to="/cart"
                    onClick={() => setOpen(false)}
                    className="flex-1 text-center px-4 py-2 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#C28624] transition-colors"
                  >
                    View Cart
                  </Link>
                </div>

                <p className="text-[11px] text-[#A3937D] text-center">
                  Session cart · Checkout available in Step 3
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NavbarCartMenu;
