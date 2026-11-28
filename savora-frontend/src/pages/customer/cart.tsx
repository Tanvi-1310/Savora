import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CakeSlice,
  Coffee,
  Flame,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import { useCart } from "../../context/cartContextObject";
import { calculateCustomerOrderTotals } from "../../types/customerOrder";
import type { Dish } from "../../types/menu";

function DishThumbnail({ dish }: { dish: Dish }) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(dish.image) && !imageError;

  const renderCategoryIcon = () => {
    const normalized = dish.category.toLowerCase();
    if (normalized.includes("dessert")) return <CakeSlice size={22} />;
    if (normalized.includes("breakfast") || normalized.includes("beverage")) {
      return <Coffee size={22} />;
    }
    if (normalized.includes("rice") || normalized.includes("starter")) {
      return <Flame size={22} />;
    }
    return <UtensilsCrossed size={22} />;
  };

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#241811] border border-[#A3937D]/30 shrink-0 flex items-center justify-center shadow-sm">
      {showImage ? (
        <img
          src={dish.image}
          alt={dish.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#241811] via-[#2F2017] to-[#1A110B] text-[#D99A32]">
          {renderCategoryIcon()}
        </div>
      )}
    </div>
  );
}

function Cart() {
  const {
    items,
    totalItems,
    subtotal,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  const [confirmClear, setConfirmClear] = useState(false);

  const totals = calculateCustomerOrderTotals(subtotal);

  const handleConfirmClear = () => {
    clearCart();
    setConfirmClear(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-scallop-pattern text-[#241811] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Compact Editorial Header */}
        <header className="bg-[#FAF7F0] text-[#241811] border-b border-[#A3937D]/25 py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
            <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.34em] sm:tracking-[0.4em] font-medium text-[#A3937D]">
              SAVORA / TASTING SELECTION
            </p>

            <h1 className="font-serif mt-3 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight text-[#241811] leading-none">
              Your Cart.
            </h1>

            <div className="mt-3.5 inline-flex items-center justify-center gap-3 sm:gap-4">
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
              <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#241811]">
                {items.length > 0
                  ? `${totalItems} ${totalItems === 1 ? "DISH" : "DISHES"} READY FOR ORDER`
                  : "CURATE YOUR TABLE ORDER"}
              </p>
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 text-sm text-[#241811]/70 max-w-xl mx-auto">
              Review your dishes, adjust portions, and inspect estimated session
              totals before proceeding to checkout.
            </p>
          </div>
        </header>

        <section
          aria-label="Shopping cart items and summary"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12"
        >
          {items.length === 0 ? (
            /* Empty Cart State */
            <div className="max-w-xl mx-auto rounded-3xl bg-[#FAF7F0]/95 border border-[#A3937D]/30 shadow-sm p-8 sm:p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto shadow-md">
                <ShoppingBag size={28} />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241811] mt-6">
                Your tasting cart is empty
              </h2>

              <p className="text-sm sm:text-base text-[#241811]/70 mt-3 leading-relaxed max-w-md mx-auto">
                Browse our seasonal starters, slow-simmered mains, fresh breads,
                and house desserts to start building your order.
              </p>

              <Link
                to="/menu"
                className="mt-7 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C28624] transition-colors shadow-sm"
              >
                <span>Explore Menu</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Selected Dishes */}
              <div className="lg:col-span-8 space-y-4">
                {/* Item List Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#A3937D] tabular-nums">
                    Selected Plates ({items.length}{" "}
                    {items.length === 1 ? "item" : "items"})
                  </p>

                  {!confirmClear && (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#241811]/75 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={14} />
                      <span>Clear Cart</span>
                    </button>
                  )}
                </div>

                {/* Clear Cart Confirmation Step */}
                {confirmClear && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        size={18}
                        className="text-red-700 shrink-0 mt-0.5"
                      />
                      <div>
                        <p className="text-sm font-semibold text-red-900">
                          Clear all dishes from your cart?
                        </p>
                        <p className="text-xs text-red-800/80 mt-0.5">
                          This removes all {totalItems} selected{" "}
                          {totalItems === 1 ? "dish" : "dishes"} from your
                          current session.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="px-3.5 py-1.5 rounded-xl border border-red-300 bg-white text-red-900 text-xs font-semibold hover:bg-red-100 transition-colors"
                      >
                        Keep Items
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmClear}
                        className="px-3.5 py-1.5 rounded-xl bg-red-700 text-white text-xs font-semibold hover:bg-red-800 transition-colors"
                      >
                        Confirm Clear
                      </button>
                    </div>
                  </div>
                )}

                {/* Cart Item Cards */}
                <div className="space-y-4">
                  {items.map(({ dish, quantity }) => {
                    const lineTotal = dish.price * quantity;

                    return (
                      <article
                        key={dish.id}
                        className="rounded-2xl bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#A3937D]/25 shadow-sm p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 hover:border-[#D99A32]/50 transition-colors"
                      >
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <DishThumbnail dish={dish} />

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]">
                              <span className="text-[#A5A68C] font-semibold">
                                {dish.category}
                              </span>
                            </div>

                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#241811] mt-0.5 leading-snug">
                              {dish.name}
                            </h2>

                            {dish.description && (
                              <p className="text-xs sm:text-sm text-[#241811]/70 mt-1 line-clamp-2 leading-relaxed">
                                {dish.description}
                              </p>
                            )}

                            <p className="text-xs text-[#A3937D] mt-2 tabular-nums">
                              Unit price:{" "}
                              <span className="font-semibold text-[#241811]">
                                ₹{dish.price.toLocaleString("en-IN")}
                              </span>
                            </p>
                          </div>
                        </div>

                        {/* Quantity Controls, Line Total & Remove */}
                        <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#A3937D]/20 shrink-0">
                          <div className="text-left sm:text-right">
                            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A3937D]">
                              Line Total
                            </span>
                            <span className="text-lg font-bold text-[#241811] tabular-nums">
                              ₹{lineTotal.toLocaleString("en-IN")}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="inline-flex items-center gap-1 rounded-full bg-[#241811] text-[#F5F0E5] px-1.5 py-1">
                              <button
                                type="button"
                                onClick={() => decrementItem(dish.id)}
                                aria-label={`Decrease ${dish.name} quantity`}
                                className="w-7 h-7 rounded-full flex items-center justify-center text-[#D99A32] hover:bg-[#35241A] transition-colors"
                              >
                                <Minus size={14} />
                              </button>

                              <span className="min-w-[1.5rem] text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() => incrementItem(dish.id)}
                                aria-label={`Increase ${dish.name} quantity`}
                                className="w-7 h-7 rounded-full flex items-center justify-center text-[#D99A32] hover:bg-[#35241A] transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(dish.id)}
                              aria-label={`Remove ${dish.name} from cart`}
                              title={`Remove ${dish.name}`}
                              className="p-2 rounded-full border border-[#A3937D]/30 text-[#A3937D] hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Order Summary Card */}
              <aside
                aria-label="Order summary"
                className="lg:col-span-4 lg:sticky lg:top-24"
              >
                <div className="rounded-3xl bg-[#241811] text-[#F5F0E5] border border-[#A3937D]/30 shadow-xl p-6 sm:p-7 space-y-6">
                  <div className="pb-4 border-b border-[#A3937D]/25">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#D99A32] font-semibold">
                      Summary
                    </p>
                    <h2 className="font-serif text-3xl font-semibold text-[#F5F0E5] mt-1">
                      Order Estimate
                    </h2>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between text-[#F5F0E5]/80">
                      <span>
                        Subtotal ({totalItems}{" "}
                        {totalItems === 1 ? "dish" : "dishes"})
                      </span>
                      <span className="font-semibold text-[#F5F0E5] tabular-nums">
                        ₹{totals.subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[#F5F0E5]/80">
                      <span>Estimated GST (5%)*</span>
                      <span className="font-semibold text-[#F5F0E5] tabular-nums">
                        ₹{totals.gstEstimate.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-[#A3937D]/25 flex items-baseline justify-between">
                      <span className="font-semibold text-[#F5F0E5]">
                        Estimated Total
                      </span>
                      <span className="font-serif text-3xl font-semibold text-[#D99A32] tabular-nums">
                        ₹{totals.total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#A3937D] leading-relaxed">
                    *GST is a demo estimate only and not a final tax
                    calculation. Cart items live in your active session state.
                  </p>

                  <div className="space-y-3 pt-1">
                    <Link
                      to="/checkout"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight size={15} />
                    </Link>

                    <Link
                      to="/menu"
                      className="w-full inline-flex items-center justify-center rounded-full border border-[#A3937D]/45 text-[#F5F0E5] hover:border-[#D99A32] hover:text-[#D99A32] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium transition-colors"
                    >
                      Continue Exploring Menu
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Cart;
