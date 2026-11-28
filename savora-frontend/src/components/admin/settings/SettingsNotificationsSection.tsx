import { Bell, Info } from "lucide-react";

import SettingsSwitch from "./SettingsSwitch";
import type { NotificationPreferenceSettings } from "../../../types/settings";

interface SettingsNotificationsSectionProps {
  value: NotificationPreferenceSettings;
  onChange: (next: NotificationPreferenceSettings) => void;
}

function SettingsNotificationsSection({
  value,
  onChange,
}: SettingsNotificationsSectionProps) {
  const updateField = <K extends keyof NotificationPreferenceSettings>(
    field: K,
    fieldValue: NotificationPreferenceSettings[K]
  ) => {
    onChange({ ...value, [field]: fieldValue });
  };

  return (
    <section
      aria-labelledby="settings-notifications-heading"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 sm:p-7 space-y-6"
    >
      <div className="flex items-start gap-3 pb-4 border-b border-[#A3937D]/20">
        <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
          <Bell size={18} />
        </div>
        <div>
          <h3
            id="settings-notifications-heading"
            className="font-serif text-2xl font-semibold text-[#241811]"
          >
            Notifications &amp; Preferences
          </h3>
          <p className="text-xs text-[#241811]/65 mt-0.5">
            Configure local session alert toggles and admin console table
            density preferences.
          </p>
        </div>
      </div>

      {/* Explicit Demo Notice Banner */}
      <div className="rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
        <Info size={16} className="text-[#D99A32] shrink-0 mt-0.5" />
        <div>
          <p className="uppercase tracking-[0.14em] text-[#D99A32] font-semibold">
            Session Demo Preferences Only
          </p>
          <p className="text-[#F5F0E5]/85 mt-1">
            Notification toggles below are interactive session demo controls and
            do not send actual email, SMS, or push notifications.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <SettingsSwitch
          id="settings-newOrderAlerts"
          label="New Order Notification Preference"
          description="Include incoming dine-in table orders in simulated admin notification preferences."
          checked={value.newOrderAlerts}
          onChange={(checked) => updateField("newOrderAlerts", checked)}
        />

        <SettingsSwitch
          id="settings-reservationRequestAlerts"
          label="Reservation Request Notification Preference"
          description="Highlight newly logged guest reservation requests in simulated host-stand alerts."
          checked={value.reservationRequestAlerts}
          onChange={(checked) =>
            updateField("reservationRequestAlerts", checked)
          }
        />

        <SettingsSwitch
          id="settings-dailyServiceSummary"
          label="Daily Service Summary Digest"
          description="Preference toggle for an end-of-service summary covering completed orders, covers, and stock alerts."
          checked={value.dailyServiceSummary}
          onChange={(checked) => updateField("dailyServiceSummary", checked)}
        />

        <SettingsSwitch
          id="settings-compactTableDensity"
          label="Compact Table Row Density"
          description="Prefer denser vertical spacing across management tables for higher-volume screens."
          checked={value.compactTableDensity}
          onChange={(checked) => updateField("compactTableDensity", checked)}
        />
      </div>
    </section>
  );
}

export default SettingsNotificationsSection;
