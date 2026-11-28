import { useState } from "react";
import { Calendar, ChevronDown, Clock3, Sparkles, Users } from "lucide-react";

import ReservationSuccess, {
  type ReservationRequestData,
} from "./ReservationSuccess";

type FormErrors = Partial<Record<keyof ReservationRequestData, string>>;

const timeOptions = [
  { label: "11:00 AM", value: "11:00" },
  { label: "11:30 AM", value: "11:30" },
  { label: "12:00 PM", value: "12:00" },
  { label: "12:30 PM", value: "12:30" },
  { label: "1:00 PM", value: "13:00" },
  { label: "1:30 PM", value: "13:30" },
  { label: "7:00 PM", value: "19:00" },
  { label: "7:30 PM", value: "19:30" },
  { label: "8:00 PM", value: "20:00" },
];

const occasionOptions = [
  "Birthday",
  "Anniversary",
  "Business Meeting",
  "Date Night",
  "Family Dinner",
];

function getTodayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const initialFormData: ReservationRequestData = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  occasion: "",
  specialRequest: "",
};

function ReservationForm() {
  const [formData, setFormData] =
    useState<ReservationRequestData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [submittedRequest, setSubmittedRequest] =
    useState<ReservationRequestData | null>(null);

  const today = getTodayLocalDate();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName =
        "Please enter your full name (at least 2 characters).";
    }

    const digitsOnly = formData.phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{10,15}$/.test(digitsOnly)) {
      nextErrors.phone = "Please enter a valid 10 to 15 digit phone number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.date) {
      nextErrors.date = "Please choose a reservation date.";
    } else if (formData.date < today) {
      nextErrors.date = "Date cannot be in the past.";
    }

    if (!formData.time) {
      nextErrors.time = "Please select a seating time.";
    }

    const guestCount = Number(formData.guests);
    if (
      !formData.guests ||
      Number.isNaN(guestCount) ||
      guestCount < 1 ||
      guestCount > 10
    ) {
      nextErrors.guests = "Please select between 1 and 10 guests.";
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

    setErrors({});
    setSubmittedRequest({
      ...formData,
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      specialRequest: formData.specialRequest.trim(),
    });
    setSummaryOpen(true);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setSubmittedRequest(null);
    setSummaryOpen(false);
  };

  const primaryFieldClass =
    "w-full min-w-0 rounded-xl bg-[#FAF7F0] border px-4 py-3.5 text-sm font-medium text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#D99A32]/50 focus:border-[#D99A32] transition-all";

  const guestFieldClass =
    "w-full min-w-0 rounded-xl bg-[#F5F0E5]/70 border px-4 py-3 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#D99A32]/30 focus:border-[#D99A32] transition-all";

  return (
    <div
      id="reservation-form"
      className="max-w-5xl mx-auto rounded-3xl bg-[#FAF7F0]/90 backdrop-blur-sm border border-[#A3937D]/35 shadow-[0_24px_60px_-15px_rgba(36,24,17,0.16)] overflow-hidden"
    >
      <form onSubmit={handleSubmit} noValidate>
        {/* Asymmetric Two-Panel Booking Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Panel (7 cols) — Reservation Essentials (Primary Visual Hierarchy) */}
          <div className="lg:col-span-7 bg-[#241811] text-[#F5F0E5] p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="pb-6 mb-7 border-b border-[#A3937D]/25">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
                  Step 1 · Seating Preferences
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.01em] text-[#F5F0E5] mt-1.5">
                  Table Inquiry
                </h2>
                <p className="text-sm text-[#F5F0E5]/70 mt-1.5 leading-relaxed">
                  Choose your preferred date, seating time, and party size.
                </p>
              </div>

              <div className="space-y-6">
                {/* Prominent Date & Time Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#D99A32] mb-2"
                    >
                      Date <span className="text-[#F5F0E5]">*</span>
                    </label>
                    <div className="relative">
                      <Calendar
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                      <input
                        id="res-date"
                        type="date"
                        name="date"
                        min={today}
                        value={formData.date}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.date)}
                        className={`${primaryFieldClass} pl-10 ${
                          errors.date ? "border-red-500" : "border-[#D99A32]/45"
                        }`}
                        required
                      />
                    </div>
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs text-red-300">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#D99A32] mb-2"
                    >
                      Time <span className="text-[#F5F0E5]">*</span>
                    </label>
                    <div className="relative">
                      <Clock3
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                      <select
                        id="res-time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.time)}
                        className={`${primaryFieldClass} appearance-none pl-10 pr-9 cursor-pointer ${
                          errors.time ? "border-red-500" : "border-[#D99A32]/45"
                        } ${!formData.time ? "text-[#A3937D]" : "text-[#241811]"}`}
                        required
                      >
                        <option value="">Select a time</option>
                        {timeOptions.map((slot) => (
                          <option
                            key={slot.value}
                            value={slot.value}
                            className="text-[#241811]"
                          >
                            {slot.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                    </div>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-xs text-red-300">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* Party Size & Occasion Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#F5F0E5]/90 mb-2"
                    >
                      Number of Guests <span className="text-[#D99A32]">*</span>
                    </label>
                    <div className="relative">
                      <Users
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                      <select
                        id="res-guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.guests)}
                        className={`${primaryFieldClass} appearance-none pl-10 pr-9 cursor-pointer ${
                          errors.guests
                            ? "border-red-500"
                            : "border-[#A3937D]/40"
                        }`}
                        required
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={String(num)}>
                            {num} Guest{num > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                    </div>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-red-300">
                        {errors.guests}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-occasion"
                      className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#F5F0E5]/90 mb-2"
                    >
                      Occasion
                    </label>
                    <div className="relative">
                      <Sparkles
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                      <select
                        id="res-occasion"
                        name="occasion"
                        value={formData.occasion}
                        onChange={handleChange}
                        className={`${primaryFieldClass} appearance-none pl-10 pr-9 border-[#A3937D]/40 cursor-pointer ${
                          !formData.occasion
                            ? "text-[#A3937D]"
                            : "text-[#241811]"
                        }`}
                      >
                        <option value="">Select occasion (optional)</option>
                        {occasionOptions.map((occasion) => (
                          <option
                            key={occasion}
                            value={occasion}
                            className="text-[#241811]"
                          >
                            {occasion}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A3937D] pointer-events-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#A3937D] mt-8 pt-5 border-t border-[#A3937D]/20 leading-relaxed">
              Tables are held for 15 minutes past seating time · Online requests
              support 1–10 guests.
            </p>
          </div>

          {/* Right Panel (5 cols) — Guest Details */}
          <div className="lg:col-span-5 bg-[#FAF7F0] text-[#241811] p-6 sm:p-9 lg:p-10 lg:border-l lg:border-[#A3937D]/25">
            <div className="pb-5 mb-6 border-b border-[#A3937D]/20">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#A3937D] font-semibold">
                Step 2 · Contact
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-[#241811] mt-1">
                Guest Details
              </h3>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="res-fullName"
                  className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-2"
                >
                  Full Name <span className="text-[#D99A32]">*</span>
                </label>
                <input
                  id="res-fullName"
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  placeholder="e.g. Aarav Mehta"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  className={`${guestFieldClass} ${
                    errors.fullName ? "border-red-600" : "border-[#A3937D]/40"
                  }`}
                  required
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-phone"
                  className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-2"
                >
                  Phone Number <span className="text-[#D99A32]">*</span>
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  className={`${guestFieldClass} ${
                    errors.phone ? "border-red-600" : "border-[#A3937D]/40"
                  }`}
                  required
                />
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-email"
                  className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-2"
                >
                  Email Address <span className="text-[#D99A32]">*</span>
                </label>
                <input
                  id="res-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  className={`${guestFieldClass} ${
                    errors.email ? "border-red-600" : "border-[#A3937D]/40"
                  }`}
                  required
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Bottom Band — Special Request & Submit */}
        <div className="border-t border-[#A3937D]/25 bg-[#F5F0E5]/70 p-6 sm:px-9 lg:px-10 sm:py-8 space-y-5">
          <div>
            <label
              htmlFor="res-specialRequest"
              className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#241811]/85 mb-2"
            >
              Special Request
            </label>
            <textarea
              id="res-specialRequest"
              rows={3}
              name="specialRequest"
              placeholder="Dietary preferences, seating notes, or celebration details (optional)..."
              value={formData.specialRequest}
              onChange={handleChange}
              className="w-full min-w-0 rounded-xl bg-[#FAF7F0] border border-[#A3937D]/40 px-4 py-3 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#D99A32]/30 focus:border-[#D99A32] transition-all resize-y"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold py-4 px-8 transition-colors shadow-sm"
          >
            Submit Reservation Request
          </button>
        </div>
      </form>

      <ReservationSuccess
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        onReset={handleReset}
        reservation={submittedRequest}
      />
    </div>
  );
}

export default ReservationForm;
