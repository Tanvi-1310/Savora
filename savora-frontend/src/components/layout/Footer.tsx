import { Link } from "react-router-dom";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import Logo from "./Logo";

function Footer() {
  return (
    <footer className="bg-[#1A110B] text-[#F5F0E5] border-t border-[#A3937D]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="lg:col-span-5">
          <Logo tone="light" />

          <p className="mt-5 text-sm text-[#A3937D] leading-relaxed max-w-sm">
            Experience exceptional dining with warm hospitality, carefully
            crafted cuisine, and seamless restaurant operations.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-3">
          <h3 className="text-xs uppercase tracking-[0.22em] text-[#D99A32] font-semibold">
            Navigation
          </h3>

          <ul className="mt-5 space-y-3 text-sm text-[#F5F0E5]/80">
            <li>
              <Link to="/" className="hover:text-[#D99A32] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/menu"
                className="hover:text-[#D99A32] transition-colors"
              >
                Menu
              </Link>
            </li>
            <li>
              <a
                href="/#about"
                className="hover:text-[#D99A32] transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <Link
                to="/reservation"
                className="hover:text-[#D99A32] transition-colors"
              >
                Reserve a Table
              </Link>
            </li>
            <li>
              <Link
                to="/login"
                className="hover:text-[#D99A32] transition-colors"
              >
                Sign In
              </Link>
            </li>
          </ul>
        </div>

        {/* Location & Contact (Existing Project Details Only) */}
        <div id="location" className="lg:col-span-4 scroll-mt-24">
          <div id="contact" className="scroll-mt-24">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#D99A32] font-semibold">
              Visit &amp; Contact
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-[#F5F0E5]/80">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="text-[#D99A32] shrink-0 mt-0.5" />
                <span>Savora Restaurant, MG Road, Mumbai, Maharashtra</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={17} className="text-[#D99A32] shrink-0" />
                <span>+91 98765 43210</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={17} className="text-[#D99A32] shrink-0" />
                <span>info@savora.com</span>
              </li>

              <li className="flex items-center gap-3">
                <Clock3 size={17} className="text-[#D99A32] shrink-0" />
                <span>Monday – Sunday · 11:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#A3937D]/15 py-6 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A3937D]">
          <p>&copy; {new Date().getFullYear()} Savora. All rights reserved.</p>
          <p>Mumbai · Fine Dining &amp; Smart Restaurant Management</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
