import { Link } from "react-router-dom";
import { UtensilsCrossed } from "lucide-react";

interface LogoProps {
  tone?: "light" | "dark";
}

function Logo({ tone = "light" }: LogoProps) {
  const textColor = tone === "light" ? "text-[#F5F0E5]" : "text-[#241811]";

  return (
    <Link to="/" className="inline-flex items-center gap-3 group">
      <span className="w-9 h-9 rounded-full border border-[#D99A32]/60 bg-[#D99A32]/15 flex items-center justify-center text-[#D99A32] transition-colors group-hover:bg-[#D99A32] group-hover:text-[#241811]">
        <UtensilsCrossed size={17} />
      </span>

      <span
        className={`font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-wide ${textColor}`}
      >
        Savora
      </span>
    </Link>
  );
}

export default Logo;
