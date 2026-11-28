import {
  CalendarClock,
  Car,
  Clock3,
  ShieldCheck,
  Utensils,
  Wifi,
} from "lucide-react";

const timeSlots = [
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

interface ReservationInfoProps {
  selectedTime: string;
  onSelectTime: (timeValue: string) => void;
}

function ReservationInfo({
  selectedTime,
  onSelectTime,
}: ReservationInfoProps) {
  const selectedSlotLabel = timeSlots.find(
    (slot) => slot.value === selectedTime
  )?.label;

  return (
    <div className="max-w-6xl mx-auto mt-12 sm:mt-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Card 1: Interactive Seating Slots & Service Hours */}
        <div className="rounded-3xl bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#A3937D]/30 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                  <CalendarClock size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#241811] leading-tight">
                    Preferred Seating Slots
                  </h3>
                  <p className="text-xs sm:text-sm text-[#241811]/65 mt-0.5">
                    Select a slot below to update the reservation form time.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-7">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot.value;

                return (
                  <button
                    key={slot.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectTime(slot.value)}
                    className={`rounded-xl py-3 px-3 text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all ${
                      isSelected
                        ? "bg-[#241811] text-[#D99A32] border-[#241811] shadow-sm"
                        : "bg-[#F5F0E5]/90 text-[#241811] border-[#A3937D]/35 hover:border-[#D99A32] hover:bg-[#F5F0E5]"
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>

            {selectedSlotLabel && (
              <p className="mt-4 text-xs font-medium text-[#241811]/75">
                Selected seating time:{" "}
                <span className="font-semibold text-[#241811]">
                  {selectedSlotLabel}
                </span>
              </p>
            )}
          </div>

          <div className="pt-6 border-t border-[#A3937D]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F5F0E5] border border-[#A3937D]/30 text-[#D99A32] flex items-center justify-center shrink-0">
                <Clock3 size={17} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A3937D] font-semibold">
                  Service Hours
                </p>
                <p className="text-sm font-medium text-[#241811] mt-0.5">
                  Monday – Sunday ·{" "}
                  <span className="whitespace-nowrap">11:00 AM – 11:00 PM</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Booking Policy & Dining Amenities */}
        <div className="rounded-3xl bg-[#241811] text-[#F5F0E5] border border-[#A3937D]/25 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#D99A32]/15 border border-[#D99A32]/35 text-[#D99A32] flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-tight">
                  Reservation Guidance
                </h3>
                <p className="text-xs sm:text-sm text-[#A3937D] mt-0.5">
                  Helpful notes before you dine with us.
                </p>
              </div>
            </div>

            <ul className="space-y-3.5 text-sm text-[#F5F0E5]/85 leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A32] mt-2 shrink-0" />
                <span>
                  Tables are held for 15 minutes past your requested seating
                  time.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A32] mt-2 shrink-0" />
                <span>
                  Online requests accommodate parties of 1 to 10 guests.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A32] mt-2 shrink-0" />
                <span>
                  Modifications or cancellations are welcomed up to 2 hours
                  before dining.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A32] mt-2 shrink-0" />
                <span>
                  For larger gatherings or private dining, mention details in
                  your request notes.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-[#A3937D]/20">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D99A32] font-semibold mb-4">
              Dining Room Amenities
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1A110B] border border-[#A3937D]/25 px-4 py-2 text-xs text-[#F5F0E5]/90">
                <Utensils size={14} className="text-[#D99A32] shrink-0" />
                <span>Fine Dining</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1A110B] border border-[#A3937D]/25 px-4 py-2 text-xs text-[#F5F0E5]/90">
                <Car size={14} className="text-[#D99A32] shrink-0" />
                <span>Free Parking</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1A110B] border border-[#A3937D]/25 px-4 py-2 text-xs text-[#F5F0E5]/90">
                <Wifi size={14} className="text-[#D99A32] shrink-0" />
                <span>Free Wi-Fi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReservationInfo;
