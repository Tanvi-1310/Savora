import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const featuredHighlights = [
  {
    name: "Signature Dining",
    subtitle: "Chef's Table",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600",
  },
  {
    name: "Plated Craft",
    subtitle: "Seasonal Tasting",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
  },
  {
    name: "Evening Cellar",
    subtitle: "Warm Ambience",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600",
  },
];

function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-end lg:items-center bg-[#241811] text-[#F5F0E5] overflow-hidden pt-28 pb-14 lg:pb-20">
      {/* Background Photography + Deep Espresso Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600"
          alt="Warmly lit dining table at Savora restaurant"
          className="w-full h-full object-cover object-center opacity-55 scale-[1.02]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A110B]/95 via-[#241811]/82 to-[#241811]/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A110B] via-transparent to-[#1A110B]/60"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D99A32] font-medium mb-5">
              Mumbai · Fine Dining &amp; Smart Hospitality
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-tight text-[#F5F0E5]">
              Where culinary craft meets{" "}
              <span className="italic text-[#D99A32]">unhurried warmth.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#F5F0E5]/80 leading-relaxed max-w-xl">
              An intimate dining experience rooted in rich spices, seasonal
              produce, and attentive table service—quietly orchestrated by
              Savora&apos;s smart hospitality platform.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D99A32] text-[#241811] text-sm font-semibold tracking-wide hover:bg-[#C28624] transition-colors shadow-md"
              >
                <span>Explore Menu</span>
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/reservation"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#A3937D]/60 text-[#F5F0E5] text-sm font-medium tracking-wide hover:border-[#D99A32] hover:text-[#D99A32] transition-colors bg-[#241811]/40 backdrop-blur-sm"
              >
                <Calendar size={16} />
                <span>Reserve a Table</span>
              </Link>
            </div>
          </motion.div>

          {/* Featured Dish Preview Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
              {featuredHighlights.map((item) => (
                <Link
                  key={item.name}
                  to="/menu"
                  className="group relative rounded-2xl overflow-hidden border border-[#A3937D]/30 bg-[#1A110B]/70 aspect-[3/4] shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1A110B] via-[#1A110B]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#D99A32] truncate">
                      {item.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm font-serif text-[#F5F0E5] leading-tight mt-0.5 truncate">
                      {item.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="hidden sm:flex items-center gap-3 mt-12 text-[11px] uppercase tracking-[0.25em] text-[#A3937D]">
          <a
            href="#about"
            className="inline-flex items-center gap-3 hover:text-[#D99A32] transition-colors"
          >
            <span className="w-8 h-px bg-[#D99A32]/70" aria-hidden="true" />
            <span>Scroll to our story</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
