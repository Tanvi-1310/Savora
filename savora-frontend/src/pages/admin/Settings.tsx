import { useMemo, useState } from "react";
import {
  AlertCircle,
  Bell,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChefHat,
  Clock3,
  RotateCcw,
  Save,
} from "lucide-react";

import SettingsProfileSection from "../../components/admin/settings/SettingsProfileSection";
import SettingsHoursSection from "../../components/admin/settings/SettingsHoursSection";
import SettingsDiningSection from "../../components/admin/settings/SettingsDiningSection";
import SettingsKitchenSection from "../../components/admin/settings/SettingsKitchenSection";
import SettingsNotificationsSection from "../../components/admin/settings/SettingsNotificationsSection";
import ResetSettingsModal from "../../components/admin/settings/ResetSettingsModal";
import {
  cloneRestaurantSettings,
  defaultRestaurantSettings,
  getFirstErrorSection,
  hasValidationErrors,
  SETTINGS_SECTIONS,
  validateRestaurantSettings,
} from "../../data/settings";
import type {
  RestaurantSettings,
  SettingsSectionId,
  SettingsValidationErrors,
} from "../../types/settings";

const EMPTY_ERRORS: SettingsValidationErrors = {
  profile: {},
  operatingHours: {},
  dining: {},
  kitchen: {},
};

const SECTION_ICONS: Record<SettingsSectionId, typeof Building2> = {
  profile: Building2,
  hours: Clock3,
  dining: CalendarCheck,
  kitchen: ChefHat,
  notifications: Bell,
};

function Settings() {
  const [activeSection, setActiveSection] =
    useState<SettingsSectionId>("profile");
  const [savedSettings, setSavedSettings] = useState<RestaurantSettings>(() =>
    cloneRestaurantSettings(defaultRestaurantSettings)
  );
  const [draftSettings, setDraftSettings] = useState<RestaurantSettings>(() =>
    cloneRestaurantSettings(defaultRestaurantSettings)
  );
  const [errors, setErrors] = useState<SettingsValidationErrors>(EMPTY_ERRORS);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(draftSettings) !== JSON.stringify(savedSettings),
    [draftSettings, savedSettings]
  );

  const isDefaultState = useMemo(
    () =>
      JSON.stringify(draftSettings) ===
        JSON.stringify(defaultRestaurantSettings) &&
      JSON.stringify(savedSettings) ===
        JSON.stringify(defaultRestaurantSettings),
    [draftSettings, savedSettings]
  );

  const updateDraft = (updater: (prev: RestaurantSettings) => RestaurantSettings) => {
    setDraftSettings((prev) => updater(prev));
    setFeedback(null);
  };

  const sectionHasError = (sectionId: SettingsSectionId): boolean => {
    if (sectionId === "profile") return Object.keys(errors.profile).length > 0;
    if (sectionId === "hours") {
      return Object.keys(errors.operatingHours).length > 0;
    }
    if (sectionId === "dining") return Object.keys(errors.dining).length > 0;
    if (sectionId === "kitchen") return Object.keys(errors.kitchen).length > 0;
    return false;
  };

  const handleSavePreferences = () => {
    const nextErrors = validateRestaurantSettings(draftSettings);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      const errorSection = getFirstErrorSection(nextErrors);
      if (errorSection && errorSection !== activeSection) {
        setActiveSection(errorSection);
      }
      setFeedback({
        type: "error",
        message:
          "Please fix the highlighted validation errors before saving preferences.",
      });
      return;
    }

    const normalized: RestaurantSettings = {
      ...cloneRestaurantSettings(draftSettings),
      profile: {
        ...draftSettings.profile,
        restaurantName: draftSettings.profile.restaurantName.trim(),
        contactEmail: draftSettings.profile.contactEmail.trim(),
        phone: draftSettings.profile.phone.trim(),
        address: draftSettings.profile.address.trim(),
      },
    };

    setDraftSettings(cloneRestaurantSettings(normalized));
    setSavedSettings(cloneRestaurantSettings(normalized));
    setFeedback({
      type: "success",
      message:
        "Preferences saved to this browser session. Reloading the page restores defaults.",
    });
  };

  const handleConfirmResetDefaults = () => {
    const freshDefaults = cloneRestaurantSettings(defaultRestaurantSettings);
    setDraftSettings(freshDefaults);
    setSavedSettings(cloneRestaurantSettings(defaultRestaurantSettings));
    setErrors(EMPTY_ERRORS);
    setResetModalOpen(false);
    setFeedback({
      type: "success",
      message: "All settings restored to default Savora session values.",
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact Editorial Settings Header */}
      <section
        aria-label="Settings overview and actions"
        className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm px-5 py-4 sm:px-6 sm:py-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A3937D]">
            SAVORA / SYSTEM PREFERENCES
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-serif text-3xl sm:text-[2rem] font-semibold text-[#241811] leading-none">
              Settings.
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D99A32]">
              THE ART OF HOSPITALITY
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/30 px-2.5 py-1 text-[11px] font-semibold text-[#241811]/80">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#D99A32]"
                aria-hidden="true"
              />
              <span>Session Demo Preferences</span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                hasUnsavedChanges
                  ? "bg-[#D99A32]/15 border-[#D99A32]/45 text-[#241811]"
                  : "bg-[#A5A68C]/20 border-[#A5A68C]/45 text-[#241811]/85"
              }`}
            >
              <span>
                {hasUnsavedChanges ? "Unsaved changes" : "Saved to session"}
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isDefaultState}
            onClick={() => setResetModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#A3937D]/40 bg-[#F5F0E5] hover:border-[#D99A32] hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2.5 text-sm font-semibold text-[#241811] transition-colors"
          >
            <RotateCcw size={15} />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            disabled={!hasUnsavedChanges}
            onClick={handleSavePreferences}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D99A32] hover:bg-[#C28624] disabled:opacity-50 disabled:cursor-not-allowed text-[#241811] px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm"
          >
            <Save size={15} />
            <span>Save Preferences</span>
          </button>
        </div>
      </section>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`rounded-2xl border px-4 py-3 flex items-center gap-3 text-sm ${
            feedback.type === "error"
              ? "bg-red-50 border-red-200 text-red-900"
              : "bg-[#FAF7F0] border-[#A5A68C]/60 text-[#241811]"
          }`}
        >
          {feedback.type === "error" ? (
            <AlertCircle size={18} className="text-red-700 shrink-0" />
          ) : (
            <CheckCircle2 size={18} className="text-[#6F7356] shrink-0" />
          )}
          <span className="font-medium">{feedback.message}</span>
        </div>
      )}

      {/* Section Tabs + Active Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Scrollable Tabs & Desktop Vertical Section Nav */}
        <nav
          aria-label="Settings sections"
          className="lg:col-span-4 rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-2.5 lg:p-3 flex lg:flex-col gap-1.5 overflow-x-auto"
        >
          {SETTINGS_SECTIONS.map((section) => {
            const Icon = SECTION_ICONS[section.id];
            const isActive = activeSection === section.id;
            const hasError = sectionHasError(section.id);

            return (
              <button
                key={section.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveSection(section.id)}
                className={`shrink-0 lg:shrink flex items-center lg:items-start gap-3 rounded-xl px-3.5 py-2.5 lg:py-3 text-left transition-colors border ${
                  isActive
                    ? "bg-[#241811] text-[#F5F0E5] border-[#241811] shadow-xs"
                    : "bg-transparent text-[#241811]/80 border-transparent hover:bg-[#F5F0E5] hover:text-[#241811]"
                }`}
              >
                <Icon
                  size={17}
                  className={`shrink-0 lg:mt-0.5 ${
                    isActive ? "text-[#D99A32]" : "text-[#A3937D]"
                  }`}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold whitespace-nowrap lg:whitespace-normal">
                      {section.label}
                    </span>
                    {hasError && (
                      <span
                        title="Contains validation errors"
                        className="w-2 h-2 rounded-full bg-red-600 shrink-0"
                        aria-label="Validation error in section"
                      />
                    )}
                  </div>
                  <p
                    className={`hidden lg:block text-[11px] mt-0.5 leading-snug ${
                      isActive ? "text-[#F5F0E5]/70" : "text-[#A3937D]"
                    }`}
                  >
                    {section.description}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Active Settings Form Section */}
        <div className="lg:col-span-8 min-w-0">
          {activeSection === "profile" && (
            <SettingsProfileSection
              value={draftSettings.profile}
              errors={errors.profile}
              onChange={(profile) => {
                setErrors((prev) => ({ ...prev, profile: {} }));
                updateDraft((prev) => ({ ...prev, profile }));
              }}
            />
          )}

          {activeSection === "hours" && (
            <SettingsHoursSection
              hours={draftSettings.operatingHours}
              errors={errors.operatingHours}
              onChange={(operatingHours) => {
                setErrors((prev) => ({ ...prev, operatingHours: {} }));
                updateDraft((prev) => ({ ...prev, operatingHours }));
              }}
            />
          )}

          {activeSection === "dining" && (
            <SettingsDiningSection
              value={draftSettings.dining}
              errors={errors.dining}
              onChange={(dining) => {
                setErrors((prev) => ({ ...prev, dining: {} }));
                updateDraft((prev) => ({ ...prev, dining }));
              }}
            />
          )}

          {activeSection === "kitchen" && (
            <SettingsKitchenSection
              value={draftSettings.kitchen}
              errors={errors.kitchen}
              onChange={(kitchen) => {
                setErrors((prev) => ({ ...prev, kitchen: {} }));
                updateDraft((prev) => ({ ...prev, kitchen }));
              }}
            />
          )}

          {activeSection === "notifications" && (
            <SettingsNotificationsSection
              value={draftSettings.notifications}
              onChange={(notifications) =>
                updateDraft((prev) => ({ ...prev, notifications }))
              }
            />
          )}
        </div>
      </div>

      {/* Reset Defaults Confirmation Modal */}
      <ResetSettingsModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={handleConfirmResetDefaults}
      />
    </div>
  );
}

export default Settings;
