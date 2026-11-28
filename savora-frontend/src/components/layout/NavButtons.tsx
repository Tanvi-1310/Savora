import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, LayoutDashboard, LogOut, ShoppingBag, User } from "lucide-react";

import NavbarCartMenu from "./NavbarCartMenu";
import { useAuth } from "../../context/authContextObject";
import { getRedirectPathForRole } from "../../types/auth";

interface NavButtonsProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

function NavButtons({ mobile = false, onNavigate }: NavButtonsProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!accountOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target as Node)
      ) {
        setAccountOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAccountOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [accountOpen]);

  const handleSignOut = () => {
    logout();
    setAccountOpen(false);
    if (onNavigate) onNavigate();
    navigate("/");
  };

  const roleDestination = getRedirectPathForRole(user?.role);

  if (mobile) {
    return (
      <div className="flex flex-col gap-3 pt-4">
        <Link
          to="/reservation"
          onClick={onNavigate}
          className="w-full text-center px-6 py-3 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C28624] transition-colors"
        >
          Reserve
        </Link>

        {isAuthenticated && user ? (
          <div className="rounded-2xl border border-[#A3937D]/25 bg-[#1A110B]/60 p-3 space-y-2">
            <div className="px-2 pb-2 border-b border-[#A3937D]/20">
              <p className="text-xs font-semibold text-[#F5F0E5] truncate">
                {user.name}
              </p>
              <p className="text-[11px] text-[#A3937D] truncate">{user.email}</p>
            </div>

            <Link
              to={roleDestination}
              onClick={onNavigate}
              className="flex items-center gap-2 px-2 py-2 rounded-lg text-xs uppercase tracking-[0.16em] text-[#F5F0E5]/85 hover:text-[#D99A32]"
            >
              <LayoutDashboard size={14} className="text-[#D99A32]" />
              <span>
                {user.role === "admin" ? "Admin Console" : "Dashboard"}
              </span>
            </Link>

            {user.role === "customer" && (
              <>
                <Link
                  to="/orders"
                  onClick={onNavigate}
                  className="flex items-center gap-2 px-2 py-2 rounded-lg text-xs uppercase tracking-[0.16em] text-[#F5F0E5]/85 hover:text-[#D99A32]"
                >
                  <ShoppingBag size={14} className="text-[#D99A32]" />
                  <span>My Orders</span>
                </Link>

                <Link
                  to="/profile"
                  onClick={onNavigate}
                  className="flex items-center gap-2 px-2 py-2 rounded-lg text-xs uppercase tracking-[0.16em] text-[#F5F0E5]/85 hover:text-[#D99A32]"
                >
                  <User size={14} className="text-[#D99A32]" />
                  <span>Profile</span>
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs uppercase tracking-[0.16em] text-red-300 hover:text-red-200 text-left"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            onClick={onNavigate}
            className="w-full text-center px-6 py-3 rounded-full border border-[#A3937D]/40 text-[#F5F0E5] text-xs uppercase tracking-[0.18em] hover:border-[#D99A32] hover:text-[#D99A32] transition-colors"
          >
            Sign In
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="hidden lg:flex items-center gap-3.5">
      <NavbarCartMenu onOpen={() => setAccountOpen(false)} />

      {isAuthenticated && user ? (
        <div className="relative" ref={accountRef}>
          <button
            type="button"
            onClick={() => setAccountOpen((prev) => !prev)}
            aria-expanded={accountOpen}
            aria-label="Open account menu"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#A3937D]/35 text-[#F5F0E5] hover:border-[#D99A32] hover:text-[#D99A32] transition-colors text-xs"
          >
            <span className="w-6 h-6 rounded-full bg-[#D99A32] text-[#241811] font-bold flex items-center justify-center text-[11px]">
              {user.name.trim().charAt(0).toUpperCase() || "U"}
            </span>
            <span className="max-w-[110px] truncate font-medium">
              {user.name}
            </span>
            <ChevronDown size={14} className="text-[#A3937D]" />
          </button>

          {accountOpen && (
            <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-[#FAF7F0] text-[#241811] border border-[#A3937D]/35 shadow-2xl py-2 z-50">
              <div className="px-4 py-2.5 border-b border-[#A3937D]/20">
                <p className="text-sm font-semibold text-[#241811] truncate">
                  {user.name}
                </p>
                <p className="text-xs text-[#A3937D] truncate">{user.email}</p>
              </div>

              <div className="py-1 text-xs">
                <Link
                  to={roleDestination}
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
                >
                  <LayoutDashboard size={15} className="text-[#D99A32]" />
                  <span>
                    {user.role === "admin" ? "Admin Console" : "Dashboard"}
                  </span>
                </Link>

                {user.role === "customer" && (
                  <>
                    <Link
                      to="/orders"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
                    >
                      <ShoppingBag size={15} className="text-[#D99A32]" />
                      <span>My Orders</span>
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 font-medium text-[#241811] hover:bg-[#F5F0E5] transition-colors"
                    >
                      <User size={15} className="text-[#D99A32]" />
                      <span>Profile</span>
                    </Link>
                  </>
                )}

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2.5 px-4 py-2 font-medium text-red-700 hover:bg-red-50 transition-colors text-left"
                >
                  <LogOut size={15} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <Link
          to="/login"
          className="text-xs uppercase tracking-[0.18em] text-[#F5F0E5]/80 hover:text-[#D99A32] transition-colors px-2 py-1.5"
        >
          Sign In
        </Link>
      )}

      <Link
        to="/reservation"
        className="px-6 py-2.5 rounded-full bg-[#D99A32] text-[#241811] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C28624] transition-colors shadow-sm"
      >
        Reserve
      </Link>
    </div>
  );
}

export default NavButtons;
