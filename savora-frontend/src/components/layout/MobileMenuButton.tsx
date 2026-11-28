import { Menu, X } from "lucide-react";

interface MobileMenuButtonProps {
  isOpen?: boolean;
  onClick?: () => void;
}

function MobileMenuButton({ isOpen = false, onClick }: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      className="lg:hidden p-2 rounded-full border border-[#A3937D]/30 text-[#F5F0E5] hover:border-[#D99A32] hover:text-[#D99A32] transition-colors"
    >
      {isOpen ? <X size={20} /> : <Menu size={20} />}
    </button>
  );
}

export default MobileMenuButton;
