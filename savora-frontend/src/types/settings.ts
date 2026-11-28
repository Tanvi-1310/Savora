export type SettingsSectionId =
  | "profile"
  | "hours"
  | "dining"
  | "kitchen"
  | "notifications";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface OperatingHourDay {
  day: DayOfWeek;
  open: boolean;
  openTime: string; // HH:mm
  closeTime: string; // HH:mm
}

export interface RestaurantProfileSettings {
  restaurantName: string;
  contactEmail: string;
  phone: string;
  address: string;
  currency: string;
  gstRate: number;
  tableCount: number;
}

export interface DiningReservationSettings {
  tableHoldMinutes: number;
  maxOnlinePartySize: number;
  cancellationNoticeHours: number;
  walkInBufferEnabled: boolean;
  manualApprovalRequired: boolean;
  serviceChargeEnabled: boolean;
  serviceChargePercent: number;
}

export interface KitchenInventorySettings {
  lowStockWarningEnabled: boolean;
  criticalStockAlertEnabled: boolean;
  criticalThresholdPercent: number;
  kitchenSoundAlertEnabled: boolean;
  kitchenVisualAlertEnabled: boolean;
  defaultPrepLeadMinutes: number;
}

export interface NotificationPreferenceSettings {
  newOrderAlerts: boolean;
  reservationRequestAlerts: boolean;
  dailyServiceSummary: boolean;
  compactTableDensity: boolean;
}

export interface RestaurantSettings {
  profile: RestaurantProfileSettings;
  operatingHours: OperatingHourDay[];
  dining: DiningReservationSettings;
  kitchen: KitchenInventorySettings;
  notifications: NotificationPreferenceSettings;
}

export interface SettingsValidationErrors {
  profile: Partial<Record<keyof RestaurantProfileSettings, string>>;
  operatingHours: Partial<Record<DayOfWeek, string>>;
  dining: Partial<Record<keyof DiningReservationSettings, string>>;
  kitchen: Partial<Record<keyof KitchenInventorySettings, string>>;
}

export const DAYS_OF_WEEK: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const CURRENCY_OPTIONS: string[] = [
  "INR (₹)",
  "USD ($)",
  "EUR (€)",
  "GBP (£)",
];
