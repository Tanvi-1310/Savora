import {
  DAYS_OF_WEEK,
  type RestaurantSettings,
  type SettingsSectionId,
  type SettingsValidationErrors,
} from "../types/settings";

export const SETTINGS_SECTIONS: {
  id: SettingsSectionId;
  label: string;
  description: string;
}[] = [
  {
    id: "profile",
    label: "Restaurant Profile",
    description: "Sample venue details, contact info, tax & table count",
  },
  {
    id: "hours",
    label: "Operating Hours",
    description: "Day-wise dining room open and closing schedules",
  },
  {
    id: "dining",
    label: "Dining & Reservations",
    description: "Hold grace period, party limits & service charge rules",
  },
  {
    id: "kitchen",
    label: "Kitchen & Inventory",
    description: "Pantry thresholds, KDS cues & preparation lead time",
  },
  {
    id: "notifications",
    label: "Notifications & Preferences",
    description: "Demo alert preferences and admin display density",
  },
];

export const defaultRestaurantSettings: RestaurantSettings = {
  profile: {
    restaurantName: "Savora Restaurant",
    contactEmail: "info@savora.com",
    phone: "+91 98765 43210",
    address: "MG Road, Mumbai, Maharashtra",
    currency: "INR (₹)",
    gstRate: 5,
    tableCount: 12,
  },
  operatingHours: DAYS_OF_WEEK.map((day) => ({
    day,
    open: true,
    openTime: "11:00",
    closeTime: "23:00",
  })),
  dining: {
    tableHoldMinutes: 15,
    maxOnlinePartySize: 10,
    cancellationNoticeHours: 2,
    walkInBufferEnabled: true,
    manualApprovalRequired: true,
    serviceChargeEnabled: false,
    serviceChargePercent: 5,
  },
  kitchen: {
    lowStockWarningEnabled: true,
    criticalStockAlertEnabled: true,
    criticalThresholdPercent: 50,
    kitchenSoundAlertEnabled: true,
    kitchenVisualAlertEnabled: true,
    defaultPrepLeadMinutes: 20,
  },
  notifications: {
    newOrderAlerts: true,
    reservationRequestAlerts: true,
    dailyServiceSummary: true,
    compactTableDensity: false,
  },
};

export function cloneRestaurantSettings(
  settings: RestaurantSettings
): RestaurantSettings {
  return {
    profile: { ...settings.profile },
    operatingHours: settings.operatingHours.map((entry) => ({ ...entry })),
    dining: { ...settings.dining },
    kitchen: { ...settings.kitchen },
    notifications: { ...settings.notifications },
  };
}

export function validateRestaurantSettings(
  settings: RestaurantSettings
): SettingsValidationErrors {
  const errors: SettingsValidationErrors = {
    profile: {},
    operatingHours: {},
    dining: {},
    kitchen: {},
  };

  // Profile validation
  if (settings.profile.restaurantName.trim().length < 2) {
    errors.profile.restaurantName =
      "Restaurant name must be at least 2 characters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.profile.contactEmail.trim())) {
    errors.profile.contactEmail = "Enter a valid contact email address.";
  }

  const phoneDigits = settings.profile.phone.replace(/[\s\-()+]/g, "");
  if (!/^\d{10,15}$/.test(phoneDigits)) {
    errors.profile.phone =
      "Enter a valid phone number (10 to 15 digits).";
  }

  if (settings.profile.address.trim().length < 4) {
    errors.profile.address = "Address must be at least 4 characters.";
  }

  if (
    !Number.isFinite(settings.profile.gstRate) ||
    settings.profile.gstRate < 0 ||
    settings.profile.gstRate > 28
  ) {
    errors.profile.gstRate = "GST rate must be between 0% and 28%.";
  }

  if (
    !Number.isInteger(settings.profile.tableCount) ||
    settings.profile.tableCount < 1 ||
    settings.profile.tableCount > 100
  ) {
    errors.profile.tableCount =
      "Dining table count must be a whole number between 1 and 100.";
  }

  // Operating hours validation
  for (const entry of settings.operatingHours) {
    if (!entry.open) continue;
    if (!entry.openTime || !entry.closeTime) {
      errors.operatingHours[entry.day] =
        "Both opening and closing times are required for open days.";
    } else if (entry.closeTime <= entry.openTime) {
      errors.operatingHours[entry.day] =
        "Closing time must be later than opening time.";
    }
  }

  // Dining & Reservations validation
  if (
    !Number.isInteger(settings.dining.tableHoldMinutes) ||
    settings.dining.tableHoldMinutes < 0 ||
    settings.dining.tableHoldMinutes > 60
  ) {
    errors.dining.tableHoldMinutes =
      "Table hold grace period must be between 0 and 60 minutes.";
  }

  if (
    !Number.isInteger(settings.dining.maxOnlinePartySize) ||
    settings.dining.maxOnlinePartySize < 1 ||
    settings.dining.maxOnlinePartySize > 30
  ) {
    errors.dining.maxOnlinePartySize =
      "Maximum online party size must be between 1 and 30 guests.";
  }

  if (
    !Number.isFinite(settings.dining.cancellationNoticeHours) ||
    settings.dining.cancellationNoticeHours < 0 ||
    settings.dining.cancellationNoticeHours > 48
  ) {
    errors.dining.cancellationNoticeHours =
      "Cancellation notice window must be between 0 and 48 hours.";
  }

  if (
    settings.dining.serviceChargeEnabled &&
    (!Number.isFinite(settings.dining.serviceChargePercent) ||
      settings.dining.serviceChargePercent < 0 ||
      settings.dining.serviceChargePercent > 25)
  ) {
    errors.dining.serviceChargePercent =
      "Service charge percentage must be between 0% and 25%.";
  }

  // Kitchen & Inventory validation
  if (
    !Number.isInteger(settings.kitchen.criticalThresholdPercent) ||
    settings.kitchen.criticalThresholdPercent < 10 ||
    settings.kitchen.criticalThresholdPercent > 90
  ) {
    errors.kitchen.criticalThresholdPercent =
      "Critical threshold must be a whole percentage between 10% and 90%.";
  }

  if (
    !Number.isInteger(settings.kitchen.defaultPrepLeadMinutes) ||
    settings.kitchen.defaultPrepLeadMinutes < 5 ||
    settings.kitchen.defaultPrepLeadMinutes > 120
  ) {
    errors.kitchen.defaultPrepLeadMinutes =
      "Default prep lead time must be between 5 and 120 minutes.";
  }

  return errors;
}

export function hasValidationErrors(
  errors: SettingsValidationErrors
): boolean {
  return (
    Object.keys(errors.profile).length > 0 ||
    Object.keys(errors.operatingHours).length > 0 ||
    Object.keys(errors.dining).length > 0 ||
    Object.keys(errors.kitchen).length > 0
  );
}

export function getFirstErrorSection(
  errors: SettingsValidationErrors
): SettingsSectionId | null {
  if (Object.keys(errors.profile).length > 0) return "profile";
  if (Object.keys(errors.operatingHours).length > 0) return "hours";
  if (Object.keys(errors.dining).length > 0) return "dining";
  if (Object.keys(errors.kitchen).length > 0) return "kitchen";
  return null;
}
