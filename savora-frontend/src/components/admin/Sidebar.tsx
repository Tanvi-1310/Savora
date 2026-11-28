import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChefHat, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";

import { adminNavItems } from "../../constants/adminNavigation";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

interface TooltipState {
  name: string;
  top: number;
}

function Sidebar({
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const handleCollapseToggle = () => {
    setTooltip(null);
    onToggleCollapse();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Admin navigation"
        className={`fixed inset-y-0 left-0 z-50 h-screen w-64 bg-[#241811] text-[#F5F0E5] border-r border-[#A3937D]/20 flex flex-col transition-all duration-200 ease-in-out lg:translate-x-0 ${
          isCollapsed ? "lg:w-[76px]" : "lg:w-64"
        } ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Brand Header & Desktop Collapse Toggle */}
        <div
          className={`h-16 shrink-0 flex items-center border-b border-[#A3937D]/20 transition-all duration-200 ${
            isCollapsed
              ? "px-5 lg:px-0 lg:justify-center"
              : "px-5 justify-between"
          }`}
        >
          <NavLink
            to="/admin/dashboard"
            onClick={onClose}
            title={isCollapsed ? "Savora Admin" : undefined}
            className="flex items-center gap-3 min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#D99A32] flex items-center justify-center text-[#241811] shadow-sm shrink-0">
              <ChefHat size={20} />
            </div>

            <div className={`min-w-0 ${isCollapsed ? "lg:hidden" : ""}`}>
              <span className="block font-serif text-xl font-semibold tracking-wide text-[#F5F0E5] leading-none truncate">
                Savora
              </span>
              <span className="block text-[11px] text-[#A3937D] mt-1 truncate">
                Admin Console
              </span>
            </div>
          </NavLink>

          {!isCollapsed && (
            <button
              type="button"
              onClick={handleCollapseToggle}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden lg:inline-flex p-1.5 rounded-lg text-[#A3937D] hover:text-[#F5F0E5] hover:bg-[#35241A] transition-colors shrink-0"
            >
              <PanelLeftClose size={18} />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-1.5 rounded-lg text-[#A3937D] hover:text-[#F5F0E5] hover:bg-[#35241A] lg:hidden shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Independently Scrollable Navigation Links */}
        <nav
          className={`flex-1 min-h-0 overflow-y-auto py-5 space-y-1.5 ${
            isCollapsed ? "px-3 lg:px-2.5" : "px-3"
          }`}
        >
          {adminNavItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  setTooltip(null);
                  onClose();
                }}
                onMouseEnter={(e) => {
                  if (!isCollapsed) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  setTooltip({
                    name: item.name,
                    top: rect.top + rect.height / 2,
                  });
                }}
                onMouseLeave={() => setTooltip(null)}
                title={isCollapsed ? item.name : undefined}
                aria-label={item.name}
                className={({ isActive }) =>
                  `flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
                    isCollapsed
                      ? "gap-3 px-3.5 lg:justify-center lg:px-0"
                      : "gap-3 px-3.5"
                  } ${
                    isActive
                      ? "bg-[#D99A32] text-[#241811] font-semibold shadow-sm"
                      : "text-[#F5F0E5]/80 hover:bg-[#35241A] hover:text-[#F5F0E5]"
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span className={`truncate ${isCollapsed ? "lg:hidden" : ""}`}>
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Expand / Footer Area */}
        <div className="shrink-0 p-3 border-t border-[#A3937D]/20">
          {isCollapsed ? (
            <>
              <button
                type="button"
                onClick={handleCollapseToggle}
                aria-label="Expand sidebar"
                title="Expand sidebar"
                className="hidden lg:flex w-full items-center justify-center p-2.5 rounded-xl text-[#A3937D] hover:text-[#F5F0E5] hover:bg-[#35241A] transition-colors"
              >
                <PanelLeftOpen size={18} />
              </button>
              <span className="block px-1 text-xs text-[#A3937D] lg:hidden">
                Smart Restaurant System
              </span>
            </>
          ) : (
            <div className="px-2 py-1 text-xs text-[#A3937D]">
              Smart Restaurant System
            </div>
          )}
        </div>
      </aside>

      {/* Fixed Collapsed Desktop Tooltip (unclipped by nav scroll) */}
      {isCollapsed && tooltip && (
        <div
          role="tooltip"
          style={{ top: tooltip.top }}
          className="pointer-events-none hidden lg:block fixed left-[88px] -translate-y-1/2 z-50 rounded-lg bg-[#1A110B] text-[#F5F0E5] border border-[#A3937D]/30 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shadow-lg"
        >
          {tooltip.name}
        </div>
      )}
    </>
  );
}

export default Sidebar;
