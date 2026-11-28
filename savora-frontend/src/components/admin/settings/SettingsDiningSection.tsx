import { CalendarCheck } from "lucide-react";

import SettingsSwitch from "./SettingsSwitch";
import type {
  DiningReservationSettings,
  SettingsValidationErrors,
} from "../../../types/settings";

interface SettingsDiningSectionProps {
  value: DiningReservationSettings;
  errors: SettingsValidationErrors["dining"];
  onChange: (next: DiningReservationSettings) => void;
}

function SettingsDiningSection({
  value,
  errors,
  onChange,
}: SettingsDiningSectionProps) {
  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] tabular-nums focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all";

  const updateField = <K extends keyof DiningReservationSettings>(
    field: K,
    fieldValue: DiningReservationSettings[K]
  ) => {
    onChange({ ...value, [field]: fieldValue });
  };

  return (
    <section
      aria-labelledby="settings-dining-heading"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 sm:p-7 space-y-6"
    >
      <div className="flex items-start gap-3 pb-4 border-b border-[#A3937D]/20">
        <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
          <CalendarCheck size={18} />
        </div>
        <div>
          <h3
            id="settings-dining-heading"
            className="font-serif text-2xl font-semibold text-[#241811]"
          >
            Dining &amp; Reservations
          </h3>
          <p className="text-xs text-[#241811]/65 mt-0.5">
            Configure host-stand seating policies, hold windows, and optional
            dine-in service charge rules for this session.
          </p>
        </div>
      </div>

      {/* Numeric Policy Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="settings-tableHoldMinutes"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Table Hold Grace (Min) *
          </label>
          <input
            id="settings-tableHoldMinutes"
            type="number"
            min={0}
            max={60}
            step={1}
            value={
              Number.isNaN(value.tableHoldMinutes) ? "" : value.tableHoldMinutes
            }
            onChange={(e) =>
              updateField(
                "tableHoldMinutes",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} ${
              errors.tableHoldMinutes ? "border-red-600" : ""
            }`}
          />
          {errors.tableHoldMinutes && (
            <p className="mt-1 text-xs text-red-700">
              {errors.tableHoldMinutes}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-maxOnlinePartySize"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Max Online Party Size *
          </label>
          <input
            id="settings-maxOnlinePartySize"
            type="number"
            min={1}
            max={30}
            step={1}
            value={
              Number.isNaN(value.maxOnlinePartySize)
                ? ""
                : value.maxOnlinePartySize
            }
            onChange={(e) =>
              updateField(
                "maxOnlinePartySize",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} ${
              errors.maxOnlinePartySize ? "border-red-600" : ""
            }`}
          />
          {errors.maxOnlinePartySize && (
            <p className="mt-1 text-xs text-red-700">
              {errors.maxOnlinePartySize}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-cancellationNoticeHours"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Cancellation Notice (Hrs) *
          </label>
          <input
            id="settings-cancellationNoticeHours"
            type="number"
            min={0}
            max={48}
            step="0.5"
            value={
              Number.isNaN(value.cancellationNoticeHours)
                ? ""
                : value.cancellationNoticeHours
            }
            onChange={(e) =>
              updateField(
                "cancellationNoticeHours",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} ${
              errors.cancellationNoticeHours ? "border-red-600" : ""
            }`}
          />
          {errors.cancellationNoticeHours && (
            <p className="mt-1 text-xs text-red-700">
              {errors.cancellationNoticeHours}
            </p>
          )}
        </div>
      </div>

      {/* Policy Switches */}
      <div className="space-y-3">
        <SettingsSwitch
          id="settings-walkInBuffer"
          label="Walk-In Seating Buffer"
          description="Reserve a flexible buffer between online slot allocations to accommodate unscheduled dining room walk-ins."
          checked={value.walkInBufferEnabled}
          onChange={(checked) => updateField("walkInBufferEnabled", checked)}
        />

        <SettingsSwitch
          id="settings-manualApproval"
          label="Manual Reservation Approval"
          description="Keep newly logged reservation requests in Pending status until reviewed and confirmed by a host."
          checked={value.manualApprovalRequired}
          onChange={(checked) => updateField("manualApprovalRequired", checked)}
        />

        <SettingsSwitch
          id="settings-serviceChargeEnabled"
          label="Apply Optional Service Charge"
          description="Enable a configurable dine-in service charge percentage for sample billing display preferences."
          checked={value.serviceChargeEnabled}
          onChange={(checked) => updateField("serviceChargeEnabled", checked)}
        />
      </div>

      {/* Service Charge Percentage when Enabled */}
      {value.serviceChargeEnabled && (
        <div className="rounded-2xl bg-white border border-[#A3937D]/25 p-4 max-w-xs">
          <label
            htmlFor="settings-serviceChargePercent"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
          >
            Service Charge Rate (%) *
          </label>
          <input
            id="settings-serviceChargePercent"
            type="number"
            min={0}
            max={25}
            step="0.5"
            value={
              Number.isNaN(value.serviceChargePercent)
                ? ""
                : value.serviceChargePercent
            }
            onChange={(e) =>
              updateField(
                "serviceChargePercent",
                e.target.value === "" ? Number.NaN : Number(e.target.value)
              )
            }
            className={`${inputClass} ${
              errors.serviceChargePercent ? "border-red-600" : ""
            }`}
          />
          {errors.serviceChargePercent && (
            <p className="mt-1 text-xs text-red-700">
              {errors.serviceChargePercent}
            </p>
          )}
        </div>
      )}

      <p className="text-[11px] text-[#A3937D]">
        Demo session rules only — changes here are isolated and do not alter
        the public customer reservation form.
      </p>
    </section>
  );
}

export default SettingsDiningSection;
