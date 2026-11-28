import { ArrowDown } from "lucide-react";

function ReservationHero() {
  return (
    <section className="relative min-h-[56vh] flex items-center justify-center bg-[#241811] text-[#F5F0E5] overflow-hidden py-20 sm:py-24 border-b border-[#A3937D]/20">
      {/* Dining Room Background Photography */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600"
          alt="Warm candlelit dining room at Savora"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#1A110B]/90 via-[#241811]/82 to-[#1A110B]/95"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D99A32] font-semibold">
          Table Reservations · MG Road, Mumbai
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-tight text-[#F5F0E5] mt-3">
          Reserve Your <span className="italic text-[#D99A32]">Table</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-[#F5F0E5]/80 leading-relaxed">
          Join us for an unhurried evening of regional spices, handcrafted
          courses, and attentive hospitality in the heart of Mumbai.
        </p>

        <div className="mt-8">
          <a
            href="#reservation-form"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#D99A32] px-8 py-3.5 text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold text-[#241811] hover:bg-[#C28624] transition-colors shadow-md"
          >
            <span>Book a Table</span>
            <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ReservationHero;
