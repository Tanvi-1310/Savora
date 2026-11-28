import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import NavButtons from "./NavButtons";
import NavbarCartMenu from "./NavbarCartMenu";
import MobileMenuButton from "./MobileMenuButton";

function Navbar() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navSurface = isHomePage
    ? isScrolled || mobileOpen
      ? "fixed top-0 inset-x-0 bg-[#241811]/95 backdrop-blur-md border-b border-[#A3937D]/20 shadow-lg"
      : "fixed top-0 inset-x-0 bg-gradient-to-b from-[#1A110B]/85 via-[#1A110B]/45 to-transparent"
    : "sticky top-0 bg-[#241811] border-b border-[#A3937D]/20 shadow-md";

  return (
    <nav className={`z-50 w-full transition-all duration-300 ${navSurface}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-20">
        <Logo tone="light" />

        <NavLinks />

        <NavButtons />

        <div className="flex items-center gap-2.5 lg:hidden">
          <NavbarCartMenu onOpen={() => setMobileOpen(false)} />
          <MobileMenuButton
            isOpen={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          />
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#241811] border-t border-[#A3937D]/20 px-5 sm:px-8 pb-6 pt-2">
          <NavLinks mobile onNavigate={() => setMobileOpen(false)} />
          <NavButtons mobile onNavigate={() => setMobileOpen(false)} />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
