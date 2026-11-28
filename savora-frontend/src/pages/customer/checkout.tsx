import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CakeSlice,
  Coffee,
  CreditCard,
  Flame,
  Info,
  ShoppingBag,
  Store,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import CheckoutConfirmation from "../../components/customer/CheckoutConfirmation";
import { useAuth } from "../../context/authContextObject";
import { useCart } from "../../context/cartContextObject";
import { useCustomerOrders } from "../../context/customerOrderContextObject";
import {
  calculateCustomerOrderTotals,
  CUSTOMER_TABLE_OPTIONS,
  DEMO_PAYMENT_METHODS,
  type CustomerOrder,
  type CustomerOrderType,
  type DemoPaymentMethod,
} from "../../types/customerOrder";
import type { Dish } from "../../types/menu";

interface CheckoutErrors {
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  tableNumber?: string;
}

function DishSummaryThumb({ dish }: { dish: Dish }) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(dish.image) && !imageError;

  const renderCategoryIcon = () => {
    const normalized = dish.category.toLowerCase();
    if (normalized.includes("dessert")) return <CakeSlice size={16} />;
    if (normalized.includes("breakfast") || normalized.includes("beverage")) {
      return <Coffee size={16} />;
    }
    if (normalized.includes("rice") || normalized.includes("starter")) {
      return <Flame size={16} />;
    }
    return <UtensilsCrossed size={16} />;
  };

  return (
    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#1A110B] border border-[#A3937D]/30 shrink-0 flex items-center justify-center">
      {showImage ? (
        <img
          src={dish.image}
          alt={dish.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <span className="text-[#D99A32]">{renderCategoryIcon()}</span>
      )}
    </div>
  );
}

function Checkout() {
  const { user } = useAuth();
  const { items, totalItems, subtotal, clearCart } = useCart();
  const { placeDemoOrder } = useCustomerOrders();

  const [orderType, setOrderType] = useState<CustomerOrderType>("Dine-In");
  const [tableNumber, setTableNumber] = useState("T1");

  // Preserve customer edits once entered; otherwise prefill cleanly from signed-in user
  const [nameOverride, setNameOverride] = useState<string | null>(null);
  const [emailOverride, setEmailOverride] = useState<string | null>(null);
  const [customerPhone, setCustomerPhone] = useState("");
  const [kitchenInstructions, setKitchenInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<DemoPaymentMethod>(
    "Pay at Counter / Table (Demo)"
  );

  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(
    null
  );

  const customerName = nameOverride ?? user?.name ?? "";
  const customerEmail = emailOverride ?? user?.email ?? "";
  const totals = calculateCustomerOrderTotals(subtotal);

  const validate = (): CheckoutErrors => {
    const nextErrors: CheckoutErrors = {};

    if (customerName.trim().length < 2) {
      nextErrors.customerName =
        "Please enter your full name (at least 2 characters).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      nextErrors.customerEmail = "Please enter a valid email address.";
    }

    const phoneDigits = customerPhone.replace(/[\s\-()+]/g, "");
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      nextErrors.customerPhone =
        "Please enter a valid phone number (10 to 15 digits).";
    }

    if (orderType === "Dine-In" && !tableNumber) {
      nextErrors.tableNumber = "Please select a dining table.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || confirmedOrder || items.length === 0) return;

    setSubmitError(null);
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const created = placeDemoOrder({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        orderType,
        tableNumber: orderType === "Dine-In" ? tableNumber : undefined,
        items,
        paymentMethod,
        kitchenInstructions: kitchenInstructions.trim() || undefined,
      });

      setConfirmedOrder(created);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to record demo order. Please check your items and try again."
      );
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/40 px-4 py-3 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  return (
    <div className="min-h-screen flex flex-col bg-scallop-pattern text-[#241811] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Compact Editorial Header */}
        <header className="bg-[#FAF7F0] text-[#241811] border-b border-[#A3937D]/25 py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
            <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.34em] sm:tracking-[0.4em] font-medium text-[#A3937D]">
              SAVORA / DEMO CHECKOUT
            </p>

            <h1 className="font-serif mt-3 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight text-[#241811] leading-none">
              {confirmedOrder ? "Order Recorded." : "Complete Your Order."}
            </h1>

            <div className="mt-3.5 inline-flex items-center justify-center gap-3 sm:gap-4">
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
              <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#241811]">
                {confirmedOrder
                  ? "SESSION DEMO CONFIRMATION"
                  : "DEMO ONLY — NO REAL PAYMENT"}
              </p>
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        <section
          aria-label={
            confirmedOrder ? "Order confirmation summary" : "Checkout form"
          }
          className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12"
        >
          {confirmedOrder ? (
            <CheckoutConfirmation order={confirmedOrder} />
          ) : items.length === 0 ? (
            /* Empty Cart Fallback */
            <div className="max-w-xl mx-auto rounded-3xl bg-[#FAF7F0]/95 border border-[#A3937D]/30 shadow-sm p-8 sm:p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-[#241811] text-[#D99A32] flex items-center justify-center mx-auto shadow-md">
                <ShoppingBag size={28} />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241811] mt-6">
                Nothing in your cart to check out
              </h2>

              <p className="text-sm sm:text-base text-[#241811]/70 mt-3 leading-relaxed max-w-md mx-auto">
                Add dishes from our menu first before completing a demo order.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/menu"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C28624] transition-colors shadow-sm"
                >
                  <span>Explore Menu</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to="/cart"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#241811]/30 text-[#241811] text-xs uppercase tracking-[0.18em] font-semibold hover:border-[#241811] hover:bg-[#F5F0E5] transition-colors"
                >
                  View Cart
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Checkout Details */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Order Type */}
                <div className="rounded-3xl bg-[#FAF7F0]/95 border border-[#A3937D]/30 shadow-sm p-5 sm:p-7 space-y-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
                      Step 1 · Service Mode
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] mt-1">
                      How would you like to dine?
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      aria-pressed={orderType === "Dine-In"}
                      onClick={() => setOrderType("Dine-In")}
                      className={`rounded-2xl border p-4 text-left transition-all flex items-start gap-3 ${
                        orderType === "Dine-In"
                          ? "bg-[#241811] text-[#F5F0E5] border-[#241811] shadow-sm"
                          : "bg-[#F5F0E5]/70 text-[#241811] border-[#A3937D]/30 hover:border-[#D99A32]"
                      }`}
                    >
                      <Utensils
                        size={18}
                        className="text-[#D99A32] shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="block text-sm font-semibold">
                          Dine-In
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            orderType === "Dine-In"
                              ? "text-[#F5F0E5]/75"
                              : "text-[#241811]/65"
                          }`}
                        >
                          Served directly to your table
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-pressed={orderType === "Takeaway"}
                      onClick={() => setOrderType("Takeaway")}
                      className={`rounded-2xl border p-4 text-left transition-all flex items-start gap-3 ${
                        orderType === "Takeaway"
                          ? "bg-[#241811] text-[#F5F0E5] border-[#241811] shadow-sm"
                          : "bg-[#F5F0E5]/70 text-[#241811] border-[#A3937D]/30 hover:border-[#D99A32]"
                      }`}
                    >
                      <Store
                        size={18}
                        className="text-[#D99A32] shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="block text-sm font-semibold">
                          Takeaway
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            orderType === "Takeaway"
                              ? "text-[#F5F0E5]/75"
                              : "text-[#241811]/65"
                          }`}
                        >
                          Collect at our reception counter
                        </span>
                      </div>
                    </button>
                  </div>

                  {orderType === "Dine-In" ? (
                    <div>
                      <label
                        htmlFor="checkout-table"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/80 mb-1.5"
                      >
                        Table Number *
                      </label>
                      <select
                        id="checkout-table"
                        value={tableNumber}
                        onChange={(e) => {
                          setTableNumber(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            tableNumber: undefined,
                          }));
                        }}
                        className={`${inputClass} cursor-pointer sm:max-w-xs ${
                          errors.tableNumber ? "border-red-600" : ""
                        }`}
                      >
                        {CUSTOMER_TABLE_OPTIONS.map((tableOpt) => (
                          <option key={tableOpt} value={tableOpt}>
                            Table {tableOpt}
                          </option>
                        ))}
                      </select>
                      {errors.tableNumber && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.tableNumber}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#F5F0E5] border border-[#A3937D]/30 p-4 flex items-start gap-3 text-xs leading-relaxed text-[#241811]/80">
                      <Info
                        size={16}
                        className="text-[#D99A32] shrink-0 mt-0.5"
                      />
                      <p>
                        Pickup instructions: Collect takeaway orders at the
                        Savora host counter (MG Road, Mumbai). Preparation timing
                        is confirmed locally and is not guaranteed online.
                      </p>
                    </div>
                  )}
                </div>

                {/* 2. Customer Information */}
                <div className="rounded-3xl bg-[#FAF7F0]/95 border border-[#A3937D]/30 shadow-sm p-5 sm:p-7 space-y-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
                      Step 2 · Guest Contact
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] mt-1">
                      Your Information
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/80 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setNameOverride(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            customerName: undefined,
                          }));
                        }}
                        placeholder="e.g. Aarav Kulkarni"
                        className={`${inputClass} ${
                          errors.customerName ? "border-red-600" : ""
                        }`}
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="checkout-email"
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/80 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="checkout-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => {
                            setEmailOverride(e.target.value);
                            setErrors((prev) => ({
                              ...prev,
                              customerEmail: undefined,
                            }));
                          }}
                          placeholder="e.g. guest@example.com"
                          className={`${inputClass} ${
                            errors.customerEmail ? "border-red-600" : ""
                          }`}
                        />
                        {errors.customerEmail && (
                          <p className="mt-1 text-xs text-red-700">
                            {errors.customerEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/80 mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => {
                            setCustomerPhone(e.target.value);
                            setErrors((prev) => ({
                              ...prev,
                              customerPhone: undefined,
                            }));
                          }}
                          placeholder="e.g. +91 98201 44100"
                          className={`${inputClass} tabular-nums ${
                            errors.customerPhone ? "border-red-600" : ""
                          }`}
                        />
                        {errors.customerPhone && (
                          <p className="mt-1 text-xs text-red-700">
                            {errors.customerPhone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-instructions"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/80 mb-1.5"
                      >
                        Kitchen Instructions (Optional)
                      </label>
                      <textarea
                        id="checkout-instructions"
                        rows={3}
                        value={kitchenInstructions}
                        onChange={(e) => setKitchenInstructions(e.target.value)}
                        placeholder="Spice preference, allergy notes, or plating guidance..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Demo Payment Method */}
                <div className="rounded-3xl bg-[#FAF7F0]/95 border border-[#A3937D]/30 shadow-sm p-5 sm:p-7 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
                        Step 3 · Settlement Selection
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] mt-1">
                        Payment Preference
                      </h2>
                    </div>

                    <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-[#D99A32]/15 border border-[#D99A32]/40 px-3 py-1 text-[11px] font-semibold text-[#241811]">
                      <CreditCard size={13} className="text-[#D99A32]" />
                      <span>Demo Only</span>
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#241811] text-[#F5F0E5] px-4 py-3 flex items-center gap-3 text-xs">
                    <Info
                      size={16}
                      className="text-[#D99A32] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-[#D99A32]">
                      Demo Only — No Real Payment Will Be Processed.
                    </span>
                  </div>

                  <div className="space-y-2.5" role="radiogroup" aria-label="Demo payment method">
                    {DEMO_PAYMENT_METHODS.map((method) => {
                      const isSelected = paymentMethod === method;
                      return (
                        <label
                          key={method}
                          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-[#F5F0E5] border-[#D99A32] ring-1 ring-[#D99A32]/40"
                              : "bg-white/75 border-[#A3937D]/25 hover:border-[#D99A32]/60"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="demoPaymentMethod"
                              value={method}
                              checked={isSelected}
                              onChange={() => setPaymentMethod(method)}
                              className="w-4 h-4 accent-[#D99A32]"
                            />
                            <span className="text-sm font-semibold text-[#241811]">
                              {method}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary & Place Demo Order */}
              <aside
                aria-label="Checkout order summary"
                className="lg:col-span-5 lg:sticky lg:top-24"
              >
                <div className="rounded-3xl bg-[#241811] text-[#F5F0E5] border border-[#A3937D]/30 shadow-xl p-6 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-[#A3937D]/25">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D99A32] font-semibold">
                        Order Summary
                      </p>
                      <h2 className="font-serif text-3xl font-semibold text-[#F5F0E5] mt-1">
                        {totalItems} {totalItems === 1 ? "Dish" : "Dishes"}
                      </h2>
                    </div>

                    <Link
                      to="/cart"
                      className="text-xs uppercase tracking-[0.14em] text-[#D99A32] hover:underline font-semibold"
                    >
                      Edit Cart
                    </Link>
                  </div>

                  {/* Line Items */}
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#A3937D]/20 pr-1">
                    {items.map(({ dish, quantity }) => (
                      <div
                        key={dish.id}
                        className="py-3 flex items-center justify-between gap-3 text-sm"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <DishSummaryThumb dish={dish} />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#F5F0E5] truncate">
                              {dish.name}
                            </p>
                            <p className="text-xs text-[#A3937D] tabular-nums">
                              {quantity} × ₹{dish.price.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>

                        <span className="font-semibold text-[#F5F0E5] tabular-nums shrink-0">
                          ₹{(dish.price * quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="pt-4 border-t border-[#A3937D]/25 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between text-[#F5F0E5]/80">
                      <span>Subtotal</span>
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
                    *GST is a demo estimate only, not a final tax calculation.
                    Submitting creates a session-only demo order without real
                    payment or backend dispatch.
                  </p>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-2xl bg-red-950/60 border border-red-400/40 px-4 py-3 flex items-start gap-2.5 text-xs text-red-100"
                    >
                      <AlertCircle size={16} className="text-red-300 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] disabled:opacity-60 text-[#241811] px-6 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm"
                  >
                    <span>
                      {isSubmitting ? "Recording Demo Order..." : "Place Demo Order"}
                    </span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </aside>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}

export default Checkout;
