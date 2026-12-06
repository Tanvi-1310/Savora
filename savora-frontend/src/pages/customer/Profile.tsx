import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Pencil,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  User as UserIcon,
  UtensilsCrossed,
  X,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import { useAuth } from "../../context/authContextObject";
import { useCart } from "../../context/cartContextObject";

type PreferredDiningType = "No Preference" | "Dine-In" | "Takeaway";
type SeatingPreference =
  | "No Preference"
  | "Main Dining Room"
  | "Window Table"
  | "Quiet Corner";
type SpicePreference = "No Preference" | "Mild" | "Medium" | "Spicy";

interface SessionDiningPreferences {
  diningType: PreferredDiningType;
  seating: SeatingPreference;
  dietaryTags: string[];
  spiceLevel: SpicePreference;
  hospitalityNote: string;
}

const DINING_TYPE_OPTIONS: PreferredDiningType[] = [
  "No Preference",
  "Dine-In",
  "Takeaway",
];

const SEATING_OPTIONS: SeatingPreference[] = [
  "No Preference",
  "Main Dining Room",
  "Window Table",
  "Quiet Corner",
];

const DIETARY_TAG_OPTIONS: string[] = [
  "Vegetarian",
  "Vegan",
  "Jain-Friendly",
  "Gluten-Free",
  "Nut-Free",
];

const SPICE_LEVEL_OPTIONS: SpicePreference[] = [
  "No Preference",
  "Mild",
  "Medium",
  "Spicy",
];

const DEFAULT_PREFERENCES: SessionDiningPreferences = {
  diningType: "No Preference",
  seating: "No Preference",
  dietaryTags: [],
  spiceLevel: "No Preference",
  hospitalityNote: "",
};

const INTERIOR_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600";

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "G";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { totalItems, subtotal } = useCart();

  // Session-only preference state (local to this page visit; not persisted)
  const [savedSessionPrefs, setSavedSessionPrefs] =
    useState<SessionDiningPreferences>(DEFAULT_PREFERENCES);
  const [draftPrefs, setDraftPrefs] =
    useState<SessionDiningPreferences>(DEFAULT_PREFERENCES);
  const [isEditingPreferences, setIsEditingPreferences] = useState(false);
  const [preferenceNotice, setPreferenceNotice] = useState<string | null>(null);
  const [bannerLoadFailed, setBannerLoadFailed] = useState(false);

  const displayName = user?.name?.trim() || "Guest";
  const displayEmail = user?.email?.trim() || "Not provided in active session";
  const displayRole = user?.role ? user.role.toUpperCase() : "CUSTOMER";
  const initials = getInitials(displayName);
  const hasCompleteIdentity = Boolean(user?.name?.trim() && user?.email?.trim());

  const handleOpenEdit = () => {
    setDraftPrefs({
      ...savedSessionPrefs,
      dietaryTags: [...savedSessionPrefs.dietaryTags],
    });
    setPreferenceNotice(null);
    setIsEditingPreferences(true);
  };

  const handleCancelEdit = () => {
    setDraftPrefs({
      ...savedSessionPrefs,
      dietaryTags: [...savedSessionPrefs.dietaryTags],
    });
    setIsEditingPreferences(false);
  };

  const handleToggleDietaryTag = (tag: string) => {
    setDraftPrefs((prev) => {
      const exists = prev.dietaryTags.includes(tag);
      return {
        ...prev,
        dietaryTags: exists
          ? prev.dietaryTags.filter((item) => item !== tag)
          : [...prev.dietaryTags, tag],
      };
    });
  };

  const handleApplySessionPreferences = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: SessionDiningPreferences = {
      ...draftPrefs,
      dietaryTags: [...draftPrefs.dietaryTags],
      hospitalityNote: draftPrefs.hospitalityNote.trim(),
    };
    setSavedSessionPrefs(cleaned);
    setDraftPrefs(cleaned);
    setIsEditingPreferences(false);
    setPreferenceNotice(
      "Updated for this view only — temporary preferences are not saved to the backend."
    );
  };

  const handleResetPreferences = () => {
    setDraftPrefs(DEFAULT_PREFERENCES);
    setSavedSessionPrefs(DEFAULT_PREFERENCES);
    setIsEditingPreferences(false);
    setPreferenceNotice("Temporary session preferences reset to defaults.");
  };

  const handleSignOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F5F0E5] bg-scallop-pattern text-[#241811] font-sans">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Compact Top-Left Section Label */}
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D99A32]">
          MY ACCOUNT
        </p>

        {/* Customer Identity Card */}
        <section
          aria-labelledby="customer-identity-heading"
          className="overflow-hidden rounded-3xl border border-[#A3937D]/25 bg-[#FAF7F0] shadow-[0_14px_40px_-20px_rgba(36,24,17,0.16)]"
        >
          {/* Restaurant Interior Banner with Role & Session Badges */}
          <div className="relative h-36 w-full overflow-hidden bg-[#241811] sm:h-44">
            {!bannerLoadFailed && (
              <img
                src={INTERIOR_BANNER_IMAGE}
                alt="Warmly lit dining room interior at Savora"
                onError={() => setBannerLoadFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#241811]/90 via-[#241811]/50 to-[#1A110B]/50"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px bg-[#D99A32]/40"
            />

            {/* Badges positioned neatly inside banner away from avatar & name */}
            <div className="relative z-10 flex h-full items-start justify-end p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-end gap-2">
                <span className="inline-flex items-center rounded-full border border-[#D99A32]/65 bg-[#241811]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D99A32] backdrop-blur-xs">
                  {displayRole}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5A68C]/55 bg-[#241811]/80 px-3 py-1 text-[11px] font-medium text-[#F5F0E5] backdrop-blur-xs">
                  <ShieldCheck size={12} className="shrink-0 text-[#A5A68C]" />
                  <span>Verified Session</span>
                </span>
              </div>
            </div>
          </div>

          {/* Lower Ivory Identity Body */}
          <div className="px-5 pb-7 pt-5 sm:px-8 sm:pb-8 sm:pt-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                {/* Circular Avatar intentionally overlapping banner/body boundary */}
                <div className="-mt-16 shrink-0 self-start sm:-mt-20">
                  <div
                    aria-hidden="true"
                    className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#FAF7F0] bg-[#241811] font-serif text-3xl font-semibold tracking-wide text-[#D99A32] shadow-md sm:h-28 sm:w-28 sm:text-4xl"
                  >
                    {initials}
                  </div>
                </div>

                {/* Customer Name & Email cleanly within the light lower surface */}
                <div className="min-w-0 flex-1">
                  <h1
                    id="customer-identity-heading"
                    className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#241811] sm:text-4xl lg:text-[2.25rem] break-words"
                  >
                    {displayName}
                  </h1>

                  <p className="mt-1.5 flex min-w-0 items-center gap-2 text-sm text-[#241811]/75">
                    <Mail size={15} className="shrink-0 text-[#D99A32]" />
                    <span className="min-w-0 break-all">{displayEmail}</span>
                  </p>
                </div>
              </div>

              {typeof user?.id === "number" && (
                <div className="shrink-0 self-start rounded-2xl border border-[#A3937D]/25 bg-[#F5F0E5]/90 px-4 py-2.5 text-left sm:self-center sm:text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A3937D]">
                    Account Reference
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#241811]">
                    ID #{user.id}
                  </p>
                </div>
              )}
            </div>

            {!hasCompleteIdentity && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#D99A32]/35 bg-[#D99A32]/10 p-3.5 text-xs text-[#241811]">
                <Info size={15} className="mt-0.5 shrink-0 text-[#D99A32]" />
                <span className="min-w-0">
                  Some account details were not provided by the active session;
                  safe fallback labels are displayed above.
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Two Cards Below Identity Section */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Card: Dining Preferences */}
          <section
            aria-labelledby="dining-preferences-heading"
            className="flex min-w-0 flex-col rounded-3xl border border-[#A3937D]/25 bg-[#FAF7F0] p-5 shadow-[0_10px_30px_-18px_rgba(36,24,17,0.14)] sm:p-7 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#A3937D]/20 pb-4">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D99A32]">
                  Personalization
                </p>
                <h2
                  id="dining-preferences-heading"
                  className="font-serif mt-1 text-2xl font-semibold text-[#241811]"
                >
                  Dining Preferences
                </h2>
              </div>

              {!isEditingPreferences ? (
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#A3937D]/40 bg-[#F5F0E5] px-4 py-1.5 text-xs font-semibold text-[#241811] transition-colors hover:border-[#D99A32] hover:bg-white"
                >
                  <Pencil size={13} className="shrink-0 text-[#D99A32]" />
                  <span>Edit</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#A3937D]/40 bg-[#F5F0E5] px-3.5 py-1.5 text-xs font-semibold text-[#241811] transition-colors hover:border-[#241811] hover:bg-white"
                >
                  <X size={13} className="shrink-0" />
                  <span>Cancel</span>
                </button>
              )}
            </div>

            {/* Session-Only Clear Disclosure */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#A5A68C]/45 bg-[#A5A68C]/15 px-4 py-3 text-xs leading-relaxed text-[#241811]/85">
              <Info size={15} className="mt-0.5 shrink-0 text-[#6F7356]" />
              <span className="min-w-0">
                <strong className="font-semibold text-[#241811]">
                  Session-only preferences:
                </strong>{" "}
                Changes apply temporarily to this visit view and are not saved
                to the backend.
              </span>
            </div>

            {preferenceNotice && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#D99A32]/40 bg-[#D99A32]/12 px-4 py-3 text-xs font-medium text-[#241811]"
              >
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#D99A32]"
                />
                <span className="min-w-0">{preferenceNotice}</span>
              </div>
            )}

            {!isEditingPreferences ? (
              <div className="mt-4 flex-1">
                <dl className="divide-y divide-[#A3937D]/20 text-sm">
                  <div className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt className="flex shrink-0 items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                      <UtensilsCrossed
                        size={14}
                        className="shrink-0 text-[#D99A32]"
                      />
                      <span>Dining Type</span>
                    </dt>
                    <dd className="min-w-0 break-words font-medium text-[#241811] sm:text-right">
                      {savedSessionPrefs.diningType}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt className="flex shrink-0 items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                      <UserIcon size={14} className="shrink-0 text-[#D99A32]" />
                      <span>Seating Preference</span>
                    </dt>
                    <dd className="min-w-0 break-words font-medium text-[#241811] sm:text-right">
                      {savedSessionPrefs.seating}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt className="flex shrink-0 items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                      <Sparkles size={14} className="shrink-0 text-[#D99A32]" />
                      <span>Dietary Preference</span>
                    </dt>
                    <dd className="flex min-w-0 flex-wrap gap-1.5 sm:justify-end">
                      {savedSessionPrefs.dietaryTags.length > 0 ? (
                        savedSessionPrefs.dietaryTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-[#D99A32]/40 bg-[#D99A32]/15 px-2.5 py-0.5 text-xs font-medium text-[#241811]"
                          >
                            {tag}
                          </span>
                        ))
                      ) : (
                        <span className="font-medium text-[#241811]/70">
                          No Preference
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt className="flex shrink-0 items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                      <Flame size={14} className="shrink-0 text-[#D99A32]" />
                      <span>Spice Preference</span>
                    </dt>
                    <dd className="min-w-0 break-words font-medium text-[#241811] sm:text-right">
                      {savedSessionPrefs.spiceLevel}
                    </dd>
                  </div>

                  {savedSessionPrefs.hospitalityNote && (
                    <div className="space-y-1.5 py-3.5">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3937D]">
                        Hospitality Note
                      </dt>
                      <dd className="break-words text-sm leading-relaxed text-[#241811]/85">
                        {savedSessionPrefs.hospitalityNote}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            ) : (
              <form
                onSubmit={handleApplySessionPreferences}
                className="mt-5 space-y-5"
              >
                {/* Dining Type */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241811]/80">
                    Dining Type
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {DINING_TYPE_OPTIONS.map((option) => {
                      const active = draftPrefs.diningType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setDraftPrefs((prev) => ({
                              ...prev,
                              diningType: option,
                            }))
                          }
                          aria-pressed={active}
                          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#241811] bg-[#241811] text-[#FAF7F0]"
                              : "border-[#A3937D]/35 bg-[#F5F0E5] text-[#241811] hover:border-[#D99A32]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Seating & Spice Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="profile-seating-preference"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241811]/80"
                    >
                      Seating Preference
                    </label>
                    <select
                      id="profile-seating-preference"
                      value={draftPrefs.seating}
                      onChange={(e) =>
                        setDraftPrefs((prev) => ({
                          ...prev,
                          seating: e.target.value as SeatingPreference,
                        }))
                      }
                      className="mt-1.5 w-full min-w-0 rounded-xl border border-[#A3937D]/40 bg-[#F5F0E5]/85 px-3.5 py-2.5 text-sm text-[#241811] focus:border-[#D99A32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A32]/25"
                    >
                      {SEATING_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="profile-spice-preference"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241811]/80"
                    >
                      Spice Preference
                    </label>
                    <select
                      id="profile-spice-preference"
                      value={draftPrefs.spiceLevel}
                      onChange={(e) =>
                        setDraftPrefs((prev) => ({
                          ...prev,
                          spiceLevel: e.target.value as SpicePreference,
                        }))
                      }
                      className="mt-1.5 w-full min-w-0 rounded-xl border border-[#A3937D]/40 bg-[#F5F0E5]/85 px-3.5 py-2.5 text-sm text-[#241811] focus:border-[#D99A32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A32]/25"
                    >
                      {SPICE_LEVEL_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dietary Preference */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241811]/80">
                    Dietary Preference
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {DIETARY_TAG_OPTIONS.map((tag) => {
                      const selected = draftPrefs.dietaryTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleToggleDietaryTag(tag)}
                          aria-pressed={selected}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            selected
                              ? "border-[#D99A32] bg-[#D99A32]/20 font-semibold text-[#241811]"
                              : "border-[#A3937D]/30 bg-[#F5F0E5]/75 text-[#241811]/80 hover:border-[#D99A32]"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              selected ? "bg-[#D99A32]" : "bg-[#A3937D]/60"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{tag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hospitality Note */}
                <div>
                  <label
                    htmlFor="profile-hospitality-note"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241811]/80"
                  >
                    Hospitality Note (Temporary)
                  </label>
                  <textarea
                    id="profile-hospitality-note"
                    rows={2}
                    maxLength={200}
                    placeholder="e.g., Warm water on arrival, extra mint chutney..."
                    value={draftPrefs.hospitalityNote}
                    onChange={(e) =>
                      setDraftPrefs((prev) => ({
                        ...prev,
                        hospitalityNote: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full min-w-0 rounded-xl border border-[#A3937D]/40 bg-[#F5F0E5]/85 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:border-[#D99A32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A32]/25"
                  />
                  <p className="mt-1 text-right text-[11px] text-[#A3937D]">
                    {draftPrefs.hospitalityNote.length}/200 characters
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D99A32] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#241811] shadow-sm transition-colors hover:bg-[#C28624]"
                  >
                    <Check size={14} className="shrink-0" />
                    <span>Apply for This Session</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetPreferences}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#A3937D]/40 bg-[#F5F0E5] px-4 py-2.5 text-xs font-semibold text-[#241811] transition-colors hover:border-[#241811] hover:bg-white"
                  >
                    <RotateCcw size={13} className="shrink-0" />
                    <span>Reset</span>
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Right Card: Account Actions */}
          <aside
            aria-labelledby="account-actions-heading"
            className="flex min-w-0 flex-col rounded-3xl border border-[#A3937D]/25 bg-[#FAF7F0] p-5 shadow-[0_10px_30px_-18px_rgba(36,24,17,0.14)] sm:p-7 lg:col-span-5"
          >
            <div className="border-b border-[#A3937D]/20 pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D99A32]">
                Navigation &amp; Session
              </p>
              <h2
                id="account-actions-heading"
                className="font-serif mt-1 text-2xl font-semibold text-[#241811]"
              >
                Account Actions
              </h2>
            </div>

            <nav
              aria-label="Account actions"
              className="mt-2 flex flex-1 flex-col justify-between"
            >
              <div className="divide-y divide-[#A3937D]/20">
                <Link
                  to="/orders"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#D99A32]/35 bg-[#D99A32]/15 text-[#241811] transition-colors group-hover:bg-[#D99A32]">
                      <ShoppingBag size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#241811] transition-colors group-hover:text-[#D99A32]">
                        My Orders
                      </p>
                      <p className="text-xs leading-relaxed text-[#241811]/70 break-words">
                        Review active status and order history
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-[#A3937D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#241811]"
                  />
                </Link>

                <Link
                  to="/cart"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#A3937D]/30 bg-[#F5F0E5] text-[#D99A32] transition-colors group-hover:border-[#D99A32]">
                      <ShoppingCart size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-[#241811] transition-colors group-hover:text-[#D99A32]">
                          Cart
                        </p>
                        <span className="inline-flex items-center rounded-full border border-[#A3937D]/30 bg-[#F5F0E5] px-2 py-0.5 text-[11px] font-semibold text-[#241811] tabular-nums">
                          {totalItems} {totalItems === 1 ? "item" : "items"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#241811]/70 tabular-nums">
                        Subtotal ₹{subtotal.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-[#A3937D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#241811]"
                  />
                </Link>

                <Link
                  to="/dashboard"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#A3937D]/30 bg-[#F5F0E5] text-[#D99A32] transition-colors group-hover:border-[#D99A32]">
                      <LayoutDashboard size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#241811] transition-colors group-hover:text-[#D99A32]">
                        Customer Dashboard
                      </p>
                      <p className="text-xs leading-relaxed text-[#241811]/70 break-words">
                        Overview of recent orders and quick links
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-[#A3937D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#241811]"
                  />
                </Link>
              </div>

              <div className="mt-4 border-t border-[#A3937D]/20 pt-4">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/75 px-4 py-3.5 text-left text-red-800 transition-colors hover:border-red-300 hover:bg-red-100/80"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <LogOut size={17} className="shrink-0 text-red-700" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">Sign Out</p>
                      <p className="text-xs leading-relaxed text-red-800/75 break-words">
                        End session and return to sign in
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="shrink-0 text-red-700" />
                </button>
              </div>
            </nav>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Profile;
