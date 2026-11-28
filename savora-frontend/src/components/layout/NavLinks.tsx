import { NavLink } from "react-router-dom";

interface NavItem {
  name: string;
  to: string;
  isSection?: boolean;
}

const publicNavItems: NavItem[] = [
  { name: "Home", to: "/" },
  { name: "Menu", to: "/menu" },
  { name: "About", to: "/#about", isSection: true },
  { name: "Location", to: "/#location", isSection: true },
  { name: "Contact", to: "/#contact", isSection: true },
];

interface NavLinksProps {
  onNavigate?: () => void;
  mobile?: boolean;
}

function NavLinks({ onNavigate, mobile = false }: NavLinksProps) {
  if (mobile) {
    return (
      <ul className="flex flex-col divide-y divide-[#A3937D]/15">
        {publicNavItems.map((item) => (
          <li key={item.name}>
            {item.isSection ? (
              <a
                href={item.to}
                onClick={onNavigate}
                className="block py-3.5 text-sm uppercase tracking-[0.2em] text-[#F5F0E5]/85 hover:text-[#D99A32] transition-colors"
              >
                {item.name}
              </a>
            ) : (
              <NavLink
                to={item.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `block py-3.5 text-sm uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#D99A32] font-semibold"
                      : "text-[#F5F0E5]/85 hover:text-[#D99A32]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="hidden lg:flex items-center">
      {publicNavItems.map((item, index) => (
        <li key={item.name} className="flex items-center">
          {index > 0 && (
            <span
              className="h-3.5 w-px bg-[#A3937D]/35 mx-5"
              aria-hidden="true"
            />
          )}

          {item.isSection ? (
            <a
              href={item.to}
              className="text-xs uppercase tracking-[0.2em] text-[#F5F0E5]/80 hover:text-[#D99A32] transition-colors"
            >
              {item.name}
            </a>
          ) : (
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `text-xs uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? "text-[#D99A32] font-semibold"
                    : "text-[#F5F0E5]/80 hover:text-[#D99A32]"
                }`
              }
            >
              {item.name}
            </NavLink>
          )}
        </li>
      ))}
    </ul>
  );
}

export default NavLinks;
