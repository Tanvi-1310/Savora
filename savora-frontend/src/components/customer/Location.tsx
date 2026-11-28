import { Clock3, Mail, MapPin, Phone } from "lucide-react";

function Location() {
  return (
    <section className="bg-[#FAF7F0] text-[#241811] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
            Find Us
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl font-medium mt-3">
            Visit Savora
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#241811]/70 leading-relaxed">
            We look forward to welcoming you at our MG Road dining room in
            Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Contact Information */}
          <div className="rounded-3xl bg-[#F5F0E5] border border-[#A3937D]/30 shadow-sm p-6 sm:p-10 flex flex-col justify-center">
            <h3 className="font-serif text-3xl font-medium text-[#241811] mb-8">
              Contact &amp; Directions
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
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

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                    Phone
                  </h4>
                  <p className="text-[#241811] mt-1 whitespace-nowrap">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                    Email
                  </h4>
                  <p className="text-[#241811] mt-1 break-words">
                    info@savora.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center shrink-0">
                  <Clock3 size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A3937D]">
                    Opening Hours
                  </h4>
                  <p className="text-[#241811] mt-1">Monday – Sunday</p>
                  <p className="text-sm text-[#241811]/75 whitespace-nowrap">
                    11:00 AM – 11:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="overflow-hidden rounded-3xl border border-[#A3937D]/30 shadow-sm bg-[#241811]">
            <iframe
              title="Savora Location"
              src="https://www.google.com/maps?q=Mumbai&output=embed"
              className="w-full h-full min-h-[360px] sm:min-h-[440px]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
