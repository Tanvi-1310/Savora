import { Building2 } from "lucide-react";

import {
  CURRENCY_OPTIONS,
  type RestaurantProfileSettings,
  type SettingsValidationErrors,
} from "../../../types/settings";

interface SettingsProfileSectionProps {
  value: RestaurantProfileSettings;
  errors: SettingsValidationErrors["profile"];
  onChange: (next: RestaurantProfileSettings) => void;
}

function SettingsProfileSection({
  value,
  errors,
  onChange,
}: SettingsProfileSectionProps) {
  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  const updateField = <K extends keyof RestaurantProfileSettings>(
    field: K,
    fieldValue: RestaurantProfileSettings[K]
  ) => {
    onChange({ ...value, [field]: fieldValue });
  };

  return (
    <section
      aria-labelledby="settings-profile-heading"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 sm:p-7 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#A3937D]/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
            <Building2 size={18} />
          </div>
          <div>
            <h3
              id="settings-profile-heading"
              className="font-serif text-2xl font-semibold text-[#241811]"
            >
              Restaurant Profile
            </h3>
            <p className="text-xs text-[#241811]/65 mt-0.5">
              Configurable sample venue details, tax display rate, and floor
              table capacity for this session.
            </p>
          </div>
        </div>

        <span className="self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3937D] bg-[#F5F0E5] border border-[#A3937D]/25 rounded-lg px-2.5 py-1">
          Sample Venue Data
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="settings-restaurantName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Restaurant Name *
          </label>
          <input
            id="settings-restaurantName"
            type="text"
            value={value.restaurantName}
            onChange={(e) => updateField("restaurantName", e.target.value)}
            className={`${inputClass} ${
              errors.restaurantName ? "border-red-600" : ""
            }`}
          />
          {errors.restaurantName && (
            <p className="mt-1 text-xs text-red-700">{errors.restaurantName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-contactEmail"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Contact Email *
          </label>
          <input
            id="settings-contactEmail"
            type="email"
            value={value.contactEmail}
            onChange={(e) => updateField("contactEmail", e.target.value)}
            className={`${inputClass} ${
              errors.contactEmail ? "border-red-600" : ""
            }`}
          />
          {errors.contactEmail && (
            <p className="mt-1 text-xs text-red-700">{errors.contactEmail}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Phone *
          </label>
          <input
            id="settings-phone"
            type="tel"
            value={value.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={`${inputClass} tabular-nums ${
              errors.phone ? "border-red-600" : ""
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-currency"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Display Currency
          </label>
          <select
            id="settings-currency"
            value={value.currency}
            onChange={(e) => updateField("currency", e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            {CURRENCY_OPTIONS.map((currencyOpt) => (
              <option key={currencyOpt} value={currencyOpt}>
                {currencyOpt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="settings-address"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
        >
          Address *
        </label>
        <input
          id="settings-address"
          type="text"
          value={value.address}
          onChange={(e) => updateField("address", e.target.value)}
          className={`${inputClass} ${errors.address ? "border-red-600" : ""}`}
        />
        {errors.address && (
          <p className="mt-1 text-xs text-red-700">{errors.address}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="settings-gstRate"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            GST Rate (%) *
          </label>
          <input
            id="settings-gstRate"
            type="number"
            min={0}
            max={28}
            step="0.5"
            value={Number.isNaN(value.gstRate) ? "" : value.gstRate}
            onChange={(e) =>
              updateField(
                "gstRate",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} tabular-nums ${
              errors.gstRate ? "border-red-600" : ""
            }`}
          />
          {errors.gstRate && (
            <p className="mt-1 text-xs text-red-700">{errors.gstRate}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-tableCount"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Dining Table Count *
          </label>
          <input
            id="settings-tableCount"
            type="number"
            min={1}
            max={100}
            step={1}
            value={Number.isNaN(value.tableCount) ? "" : value.tableCount}
            onChange={(e) =>
              updateField(
                "tableCount",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} tabular-nums ${
              errors.tableCount ? "border-red-600" : ""
            }`}
          />
          {errors.tableCount && (
            <p className="mt-1 text-xs text-red-700">{errors.tableCount}</p>
          )}
        </div>
      </div>

      <p className="text-[11px] text-[#A3937D]">
        Sample configuration only — edits here remain in session state and do
        not update customer pages or backend data.
      </p>
    </section>
  );
}

export default SettingsProfileSection;
