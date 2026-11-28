import { useEffect, useState } from "react";
import { CalendarPlus, X } from "lucide-react";

import {
  getLocalDateString,
  OCCASION_OPTIONS,
  RESERVATION_TABLES,
  RESERVATION_TIME_SLOTS,
  type Reservation,
} from "../../types/reservation";

export type NewReservationPayload = Omit<
  Reservation,
  "id" | "bookingCode" | "status"
>;

interface AddReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (payload: NewReservationPayload) => void;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  specialRequest: string;
  table: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getInitialValues(): FormValues {
  return {
    fullName: "",
    phone: "",
    email: "",
    date: getLocalDateString(0),
    time: "19:00",
    guests: "2",
    occasion: "",
    specialRequest: "",
    table: "",
  };
}

function AddReservationModalContent({
  onClose,
  onAdd,
}: Omit<AddReservationModalProps, "isOpen">) {
  const [values, setValues] = useState<FormValues>(getInitialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  const today = getLocalDateString(0);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleFieldChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (values.fullName.trim().length < 2) {
      nextErrors.fullName =
        "Please enter the guest's full name (at least 2 characters).";
    }

    const phoneDigits = values.phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      nextErrors.phone = "Enter a valid phone number (10 to 15 digits).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.date) {
      nextErrors.date = "Please choose a reservation date.";
    } else if (values.date < today) {
      nextErrors.date = "Past dates cannot be selected for new bookings.";
    }

    if (!values.time) {
      nextErrors.time = "Please select a reservation time.";
    }

    const guestCount = Number(values.guests);
    if (
      !values.guests.trim() ||
      Number.isNaN(guestCount) ||
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > 16
    ) {
      nextErrors.guests = "Guest count must be between 1 and 16.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAdd({
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      date: values.date,
      time: values.time,
      guests: Number(values.guests),
      occasion: values.occasion.trim(),
      specialRequest: values.specialRequest.trim(),
      table: values.table || null,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-reservation-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close new reservation modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#A3937D] hover:text-[#241811] hover:bg-[#F5F0E5] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-[#A3937D]/20 pr-10">
          <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
            <CalendarPlus size={18} />
          </div>
          <div>
            <h2
              id="add-reservation-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#241811] leading-tight"
            >
              New Reservation
            </h2>
            <p className="text-xs text-[#A3937D] mt-0.5">
              Log a phone or walk-in booking for this session (starts as
              Pending).
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Guest Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-res-fullName"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Guest Name *
              </label>
              <input
                id="new-res-fullName"
                type="text"
                value={values.fullName}
                onChange={(e) => handleFieldChange("fullName", e.target.value)}
                placeholder="e.g. Aarav Kulkarni"
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="new-res-phone"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Phone *
              </label>
              <input
                id="new-res-phone"
                type="tel"
                value={values.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                placeholder="e.g. +91 98201 55410"
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="new-res-email"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
            >
              Email *
            </label>
            <input
              id="new-res-email"
              type="email"
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              placeholder="e.g. guest@example.com"
              className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email}</p>
            )}
          </div>

          {/* Date, Time & Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="new-res-date"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Date *
              </label>
              <input
                id="new-res-date"
                type="date"
                min={today}
                value={values.date}
                onChange={(e) => handleFieldChange("date", e.target.value)}
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              />
              {errors.date && (
                <p className="mt-1 text-xs text-red-700">{errors.date}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="new-res-time"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Time *
              </label>
              <select
                id="new-res-time"
                value={values.time}
                onChange={(e) => handleFieldChange("time", e.target.value)}
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              >
                <option value="">Select time</option>
                {RESERVATION_TIME_SLOTS.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p className="mt-1 text-xs text-red-700">{errors.time}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="new-res-guests"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Guests (1–16) *
              </label>
              <input
                id="new-res-guests"
                type="number"
                min={1}
                max={16}
                step={1}
                value={values.guests}
                onChange={(e) => handleFieldChange("guests", e.target.value)}
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] tabular-nums focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              />
              {errors.guests && (
                <p className="mt-1 text-xs text-red-700">{errors.guests}</p>
              )}
            </div>
          </div>

          {/* Occasion & Optional Table */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-res-occasion"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Occasion (Optional)
              </label>
              <select
                id="new-res-occasion"
                value={values.occasion}
                onChange={(e) => handleFieldChange("occasion", e.target.value)}
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              >
                <option value="">Standard Dining</option>
                {OCCASION_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="new-res-table"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
              >
                Table Assignment (Optional)
              </label>
              <select
                id="new-res-table"
                value={values.table}
                onChange={(e) => handleFieldChange("table", e.target.value)}
                className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
              >
                <option value="">Unassigned (Assign later)</option>
                {RESERVATION_TABLES.map((tableName) => (
                  <option key={tableName} value={tableName}>
                    Table {tableName}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-[#A3937D]">
                Manual host assignment only; live floor availability is not
                checked automatically.
              </p>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label
              htmlFor="new-res-specialRequest"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/75 mb-1.5"
            >
              Special Requests (Optional)
            </label>
            <textarea
              id="new-res-specialRequest"
              rows={2}
              value={values.specialRequest}
              onChange={(e) =>
                handleFieldChange("specialRequest", e.target.value)
              }
              placeholder="Dietary notes, high chair request, seating preference..."
              className="w-full rounded-xl bg-[#F5F0E5]/80 border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 resize-none"
            />
          </div>

          {/* Submit Actions */}
          <div className="pt-4 border-t border-[#A3937D]/20 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#A3937D]/40 text-sm font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-sm font-semibold transition-colors shadow-sm"
            >
              Add Reservation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AddReservationModal({
  isOpen,
  onClose,
  onAdd,
}: AddReservationModalProps) {
  if (!isOpen) return null;

  return <AddReservationModalContent onClose={onClose} onAdd={onAdd} />;
}

export default AddReservationModal;
