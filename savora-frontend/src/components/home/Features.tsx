import { CalendarCheck, PackageCheck, QrCode, Sparkles } from "lucide-react";

const storyPillars = [
  {
    title: "Table Reservations",
    description: "Book intimate tables online with live seating availability.",
    icon: CalendarCheck,
  },
  {
    title: "Tabletop QR Menu",
    description: "Browse seasonal courses and place orders effortlessly.",
    icon: QrCode,
  },
  {
    title: "Fresh Pantry & Stock",
    description: "Daily ingredient tracking ensures peak kitchen readiness.",
    icon: PackageCheck,
  },
  {
    title: "Thoughtful Recommendations",
    description: "Curated dish pairings tailored to guest preferences.",
    icon: Sparkles,
  },
];

function Features() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#FAF7F0] text-[#241811] border-b border-[#A3937D]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Story Column */}
        <div className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
            Our Philosophy
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-[#241811] mt-4">
            A dining room built on{" "}
            <span className="italic text-[#A3937D]">ritual and precision.</span>
          </h2>

          <p className="mt-6 text-[#241811]/75 text-base sm:text-lg leading-relaxed">
            At Savora, hospitality begins long before the first course arrives
            at your table. Slow-simmered recipes and warm Indian spices meet a
            calm, intelligent dining workflow that keeps every guest unhurried
            and cared for.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-6 pt-8 border-t border-[#A3937D]/25">
            {storyPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F0E5] border border-[#A3937D]/30 flex items-center justify-center text-[#D99A32] shrink-0">
                    <Icon size={18} />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#241811]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#241811]/70 mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Layered Editorial Photography Column */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7">
              <div className="rounded-3xl overflow-hidden border border-[#A3937D]/30 shadow-xl aspect-[4/5] bg-[#241811]">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600"
                  alt="Plated signature dish crafted by Savora chefs"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#A3937D]/30 shadow-lg aspect-square bg-[#241811]">
                <img
                  src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600"
                  alt="Evening ambience inside Savora dining room"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="rounded-2xl bg-[#241811] text-[#F5F0E5] p-5 border border-[#A3937D]/25 shadow-lg">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D99A32]">
                  Daily Service
                </p>
                <p className="font-serif text-xl mt-1.5">
                  11:00 AM – 11:00 PM
                </p>
                <p className="text-xs text-[#A3937D] mt-1">
                  MG Road, Mumbai
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
