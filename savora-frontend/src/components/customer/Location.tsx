import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const MAP_QUERY = encodeURIComponent("MG Road, Mumbai, Maharashtra");
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

function Location() {
  return (
    <section
      id="location"
      className="scroll-mt-24 bg-[#FAF7F0] text-[#241811] py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
            Find Us
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-2 text-[#241811]">
            Visit Savora
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Contact & Directions Card */}
          <div
            id="contact"
            className="scroll-mt-24 rounded-3xl bg-[#F5F0E5] border border-[#A3937D]/30 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#241811]">
                  Contact &amp; Directions
                </h3>

                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A3937D]">
                  Sample Venue Info
                </span>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                      Address
                    </h4>
                    <p className="text-[#241811] mt-1 font-medium">
                      Savora Restaurant
                    </p>
                    <p className="text-sm text-[#241811]/75">
                      MG Road, Mumbai, Maharashtra
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                      Phone
                    </h4>
                    <a
                      href="tel:+919876543210"
                      className="inline-block text-[#241811] mt-1 font-medium hover:text-[#D99A32] transition-colors whitespace-nowrap"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                      Email
                    </h4>
                    <a
                      href="mailto:info@savora.com"
                      className="inline-block text-[#241811] mt-1 font-medium hover:text-[#D99A32] transition-colors break-words"
                    >
                      info@savora.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                    <Clock3 size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                      Opening Hours
                    </h4>
                    <p className="text-[#241811] mt-1 font-medium">
                      Monday – Sunday
                    </p>
                    <p className="text-sm text-[#241811]/75 whitespace-nowrap">
                      11:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#A3937D]/25 space-y-3.5">
              <p className="text-xs text-[#241811]/65 leading-relaxed">
                Sample venue address, phone, and email displayed for preview
                purposes.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/reservation"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors shadow-xs"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight size={14} />
                </Link>

                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#A3937D]/45 bg-[#FAF7F0] hover:border-[#D99A32] hover:bg-white text-[#241811] px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={13} className="text-[#D99A32]" />
                </a>
              </div>
            </div>
          </div>

          {/* Area Map */}
          <div className="overflow-hidden rounded-3xl border border-[#A3937D]/30 shadow-sm bg-[#241811] min-h-[320px] sm:min-h-[380px]">
            <iframe
              title="Area map of MG Road, Mumbai, Maharashtra"
              src={MAP_EMBED_URL}
              className="w-full h-full min-h-[320px] sm:min-h-[380px]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
