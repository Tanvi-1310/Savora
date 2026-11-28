import { ChefHat } from "lucide-react";

import SettingsSwitch from "./SettingsSwitch";
import type {
  KitchenInventorySettings,
  SettingsValidationErrors,
} from "../../../types/settings";

interface SettingsKitchenSectionProps {
  value: KitchenInventorySettings;
  errors: SettingsValidationErrors["kitchen"];
  onChange: (next: KitchenInventorySettings) => void;
}

function SettingsKitchenSection({
  value,
  errors,
  onChange,
}: SettingsKitchenSectionProps) {
  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] tabular-nums focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  const updateField = <K extends keyof KitchenInventorySettings>(
    field: K,
    fieldValue: KitchenInventorySettings[K]
  ) => {
    onChange({ ...value, [field]: fieldValue });
  };

  return (
    <section
      aria-labelledby="settings-kitchen-heading"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 sm:p-7 space-y-6"
    >
      <div className="flex items-start gap-3 pb-4 border-b border-[#A3937D]/20">
        <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
          <ChefHat size={18} />
        </div>
        <div>
          <h3
            id="settings-kitchen-heading"
            className="font-serif text-2xl font-semibold text-[#241811]"
          >
            Kitchen &amp; Inventory
          </h3>
          <p className="text-xs text-[#241811]/65 mt-0.5">
            Define sample stock warning thresholds and kitchen ticket queue
            alert preferences for this session.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="settings-criticalThresholdPercent"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Critical Stock Threshold (% of Reorder) *
          </label>
          <input
            id="settings-criticalThresholdPercent"
            type="number"
            min={10}
            max={90}
            step={1}
            value={
              Number.isNaN(value.criticalThresholdPercent)
                ? ""
                : value.criticalThresholdPercent
            }
            onChange={(e) =>
              updateField(
                "criticalThresholdPercent",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} ${
              errors.criticalThresholdPercent ? "border-red-600" : ""
            }`}
          />
          {errors.criticalThresholdPercent ? (
            <p className="mt-1 text-xs text-red-700">
              {errors.criticalThresholdPercent}
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-[#A3937D]">
              Default 50% marks items at or below half of minimum stock as
              critical.
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-defaultPrepLeadMinutes"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Default Preparation Lead Time (Min) *
          </label>
          <input
            id="settings-defaultPrepLeadMinutes"
            type="number"
            min={5}
            max={120}
            step={1}
            value={
              Number.isNaN(value.defaultPrepLeadMinutes)
                ? ""
                : value.defaultPrepLeadMinutes
            }
            onChange={(e) =>
              updateField(
                "defaultPrepLeadMinutes",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} ${
              errors.defaultPrepLeadMinutes ? "border-red-600" : ""
            }`}
          />
          {errors.defaultPrepLeadMinutes ? (
            <p className="mt-1 text-xs text-red-700">
              {errors.defaultPrepLeadMinutes}
            </p>
          ) : (
            <p className="mt-1 text-[11px] text-[#A3937D]">
              Estimated kitchen ticket turnaround target displayed in session
              preferences.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <SettingsSwitch
          id="settings-lowStockWarning"
          label="Low-Stock Warning Indicator"
          description="Highlight ingredients when quantities reach or fall below their configured minimum reorder level."
          checked={value.lowStockWarningEnabled}
          onChange={(checked) => updateField("lowStockWarningEnabled", checked)}
        />

        <SettingsSwitch
          id="settings-criticalStockAlert"
          label="Critical-Stock Alert Badge"
          description="Prioritize depleted or critically low pantry items using high-contrast espresso alert pills."
          checked={value.criticalStockAlertEnabled}
          onChange={(checked) =>
            updateField("criticalStockAlertEnabled", checked)
          }
        />

        <SettingsSwitch
          id="settings-kitchenSoundAlert"
          label="Kitchen Order Sound Alert"
          description="Preference flag for an audible chime on the kitchen ticket station when new orders enter Pending."
          checked={value.kitchenSoundAlertEnabled}
          onChange={(checked) =>
            updateField("kitchenSoundAlertEnabled", checked)
          }
        />

        <SettingsSwitch
          id="settings-kitchenVisualAlert"
          label="Kitchen Visual Ticket Pulse"
          description="Preference flag for visual emphasis on newly arrived kitchen tickets awaiting prep."
          checked={value.kitchenVisualAlertEnabled}
          onChange={(checked) =>
            updateField("kitchenVisualAlertEnabled", checked)
          }
        />
      </div>

      <p className="text-[11px] text-[#A3937D]">
        Session preference preview only — existing Inventory calculations and
        Orders queue behavior remain unchanged.
      </p>
    </section>
  );
}

export default SettingsKitchenSection;
