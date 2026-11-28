import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  IndianRupee,
  ShoppingBag,
  Users,
} from "lucide-react";

const platformHighlights = [
  {
    label: "Today's Orders",
    value: "248",
    note: "Live kitchen sync",
    icon: ShoppingBag,
  },
  {
    label: "Daily Revenue",
    value: "₹85K",
    note: "Real-time settlement",
    icon: IndianRupee,
  },
  {
    label: "Reservations",
    value: "64",
    note: "Confirmed tables",
    icon: CalendarCheck,
  },
  {
    label: "Staff On Duty",
    value: "18",
    note: "Front & kitchen team",
    icon: Users,
  },
];

function DashboardPreview() {
  return (
    <section className="py-20 sm:py-28 bg-[#241811] text-[#F5F0E5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
              The Savora Platform
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] mt-3">
              Behind every calm dining room is{" "}
              <span className="italic text-[#D99A32]">quiet intelligence.</span>
            </h2>
            <p className="mt-4 text-[#F5F0E5]/75 text-base leading-relaxed">
              Savora connects front-of-house reservations, live kitchen queues,
              menu availability, and revenue insights into one unified workspace.
            </p>
          </div>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3 rounded-full border border-[#A3937D]/45 text-xs uppercase tracking-[0.18em] text-[#F5F0E5] hover:border-[#D99A32] hover:text-[#D99A32] transition-colors"
          >
            <span>Staff &amp; Admin Portal</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Refined Operational Preview Panel */}
        <div className="mt-12 rounded-3xl bg-[#1A110B] border border-[#A3937D]/25 p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#A3937D]/20">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A3937D]">
                Live Operations Snapshot
              </p>
              <p className="font-serif text-2xl text-[#F5F0E5] mt-1">
                Service Overview — Evening Shift
              </p>
            </div>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D99A32]/15 border border-[#D99A32]/30 text-xs text-[#D99A32]">
              <span className="w-2 h-2 rounded-full bg-[#D99A32]" />
              Synchronized
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {platformHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#241811] border border-[#A3937D]/20 p-6 hover:border-[#D99A32]/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#A3937D]">
                      {item.label}
                    </span>
                    <Icon size={18} className="text-[#D99A32]" />
                  </div>

                  <p className="font-serif text-4xl font-semibold text-[#F5F0E5] mt-4">
                    {item.value}
                  </p>

                  <p className="text-xs text-[#A5A68C] mt-2">{item.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardPreview;
