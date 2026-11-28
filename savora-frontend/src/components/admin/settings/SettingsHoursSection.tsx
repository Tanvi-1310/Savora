import { Clock3, Copy } from "lucide-react";

import type {
  DayOfWeek,
  OperatingHourDay,
  SettingsValidationErrors,
} from "../../../types/settings";

interface SettingsHoursSectionProps {
  hours: OperatingHourDay[];
  errors: SettingsValidationErrors["operatingHours"];
  onChange: (next: OperatingHourDay[]) => void;
}

function SettingsHoursSection({
  hours,
  errors,
  onChange,
}: SettingsHoursSectionProps) {
  const mondaySchedule = hours.find((entry) => entry.day === "Monday");

  const handleToggleDay = (day: DayOfWeek) => {
    onChange(
      hours.map((entry) =>
        entry.day === day ? { ...entry, open: !entry.open } : entry
      )
    );
  };

  const handleTimeChange = (
    day: DayOfWeek,
    field: "openTime" | "closeTime",
    value: string
  ) => {
    onChange(
      hours.map((entry) =>
        entry.day === day ? { ...entry, [field]: value } : entry
      )
    );
  };

  const handleCopyMondayToOpenDays = () => {
    if (!mondaySchedule) return;
    onChange(
      hours.map((entry) =>
        entry.open
          ? {
              ...entry,
              openTime: mondaySchedule.openTime,
              closeTime: mondaySchedule.closeTime,
            }
          : entry
      )
    );
  };

  return (
    <section
      aria-labelledby="settings-hours-heading"
      className="rounded-2xl bg-[#FAF7F0] border border-[#A3937D]/25 shadow-sm p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#A3937D]/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
            <Clock3 size={18} />
          </div>
          <div>
            <h3
              id="settings-hours-heading"
              className="font-serif text-2xl font-semibold text-[#241811]"
            >
              Operating Hours
            </h3>
            <p className="text-xs text-[#241811]/65 mt-0.5">
              Set weekly dining service hours. Closed days disable their time
              pickers automatically.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyMondayToOpenDays}
          disabled={!mondaySchedule || !mondaySchedule.open}
          title={
            mondaySchedule && !mondaySchedule.open
              ? "Enable Monday first to copy its hours"
              : "Apply Monday's opening and closing times to all open days"
          }
          className="self-start md:self-auto inline-flex items-center gap-2 rounded-xl border border-[#A3937D]/40 bg-[#F5F0E5] px-3.5 py-2 text-xs font-semibold text-[#241811] hover:border-[#D99A32] hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
        >
          <Copy size={14} className="text-[#D99A32]" />
          <span>Copy Monday Hours to All Open Days</span>
        </button>
      </div>

      <div className="space-y-3">
        {hours.map((entry) => {
          const dayError = errors[entry.day];

          return (
            <div
              key={entry.day}
              className={`rounded-2xl border px-4 py-3.5 transition-colors ${
                dayError
                  ? "bg-red-50/40 border-red-300"
                  : entry.open
                  ? "bg-[#F5F0E5]/70 border-[#A3937D]/25"
                  : "bg-[#F5F0E5]/35 border-[#A3937D]/20 opacity-80"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Day & Open/Closed Toggle */}
                <div className="flex items-center justify-between sm:justify-start gap-4 min-w-[190px]">
                  <span className="text-sm font-semibold text-[#241811] w-24">
                    {entry.day}
                  </span>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={entry.open}
                    aria-label={`Toggle ${entry.day} open status`}
                    onClick={() => handleToggleDay(entry.day)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      entry.open
                        ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
                        : "bg-white text-[#A3937D] border-[#A3937D]/40"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        entry.open ? "bg-[#D99A32]" : "bg-[#A3937D]"
                      }`}
                    />
                    <span>{entry.open ? "Open" : "Closed"}</span>
                  </button>
                </div>

                {/* Opening & Closing Time Inputs */}
                <div className="grid grid-cols-2 gap-3 sm:w-auto">
                  <div>
                    <label
                      htmlFor={`open-${entry.day}`}
                      className="block text-[10px] uppercase tracking-[0.12em] font-semibold text-[#A3937D] mb-1"
                    >
                      Opening Time
                    </label>
                    <input
                      id={`open-${entry.day}`}
                      type="time"
                      disabled={!entry.open}
                      value={entry.openTime}
                      onChange={(e) =>
                        handleTimeChange(entry.day, "openTime", e.target.value)
                      }
                      className="w-full rounded-xl bg-white border border-[#A3937D]/35 px-3 py-1.5 text-sm text-[#241811] tabular-nums disabled:bg-[#E8E0D2]/60 disabled:text-[#A3937D] disabled:cursor-not-allowed focus:outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`close-${entry.day}`}
                      className="block text-[10px] uppercase tracking-[0.12em] font-semibold text-[#A3937D] mb-1"
                    >
                      Closing Time
                    </label>
                    <input
                      id={`close-${entry.day}`}
                      type="time"
                      disabled={!entry.open}
                      value={entry.closeTime}
                      onChange={(e) =>
                        handleTimeChange(entry.day, "closeTime", e.target.value)
                      }
                      className="w-full rounded-xl bg-white border border-[#A3937D]/35 px-3 py-1.5 text-sm text-[#241811] tabular-nums disabled:bg-[#E8E0D2]/60 disabled:text-[#A3937D] disabled:cursor-not-allowed focus:outline-none focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25"
                    />
                  </div>
                </div>
              </div>

              {dayError && (
                <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                  {dayError}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SettingsHoursSection;
