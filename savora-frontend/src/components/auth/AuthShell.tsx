import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarCheck, ShieldCheck, UtensilsCrossed } from "lucide-react";

import Logo from "../layout/Logo";

interface AuthShellProps {
  eyebrow: string;
  editorialTitle: ReactNode;
  editorialDescription: string;
  children: ReactNode;
}

function AuthShell({
  eyebrow,
  editorialTitle,
  editorialDescription,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-scallop-pattern text-[#241811] flex flex-col justify-center px-4 py-6 sm:px-8 sm:py-10">
      <div className="w-full max-w-5xl mx-auto space-y-4">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-between gap-4 px-1">
          <Logo tone="dark" />

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F0]/90 border border-[#A3937D]/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#241811] hover:border-[#D99A32] hover:bg-white transition-colors shadow-xs"
          >
            <ArrowLeft size={14} className="text-[#D99A32]" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Asymmetric Split-Screen Editorial Card */}
        <div className="rounded-3xl overflow-hidden bg-[#FAF7F0] border border-[#A3937D]/35 shadow-[0_24px_60px_-15px_rgba(36,24,17,0.18)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Espresso Panel */}
          <aside className="lg:col-span-5 bg-[#241811] text-[#F5F0E5] p-6 sm:p-9 lg:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#D99A32]/10 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <p className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
                {eyebrow}
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.08] text-[#F5F0E5] mt-3">
                {editorialTitle}
              </h2>

              <p className="text-sm text-[#F5F0E5]/75 mt-4 leading-relaxed">
                {editorialDescription}
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-[#A3937D]/25 space-y-3.5 text-xs hidden sm:block">
              <div className="flex items-center gap-3 text-[#F5F0E5]/85">
                <span className="w-8 h-8 rounded-lg bg-[#D99A32]/15 border border-[#D99A32]/30 text-[#D99A32] flex items-center justify-center shrink-0">
                  <UtensilsCrossed size={15} />
                </span>
                <span>Curated seasonal menu &amp; table ordering</span>
              </div>

              <div className="flex items-center gap-3 text-[#F5F0E5]/85">
                <span className="w-8 h-8 rounded-lg bg-[#D99A32]/15 border border-[#D99A32]/30 text-[#D99A32] flex items-center justify-center shrink-0">
                  <CalendarCheck size={15} />
                </span>
                <span>Effortless reservation requests &amp; history</span>
              </div>

              <div className="flex items-center gap-3 text-[#F5F0E5]/85">
                <span className="w-8 h-8 rounded-lg bg-[#D99A32]/15 border border-[#D99A32]/30 text-[#D99A32] flex items-center justify-center shrink-0">
                  <ShieldCheck size={15} />
                </span>
                <span>Role-aware access for guests &amp; hospitality staff</span>
              </div>

              <p className="pt-2 text-[11px] uppercase tracking-[0.16em] text-[#A3937D]">
                MG Road, Mumbai · 11:00 AM – 11:00 PM
              </p>
            </div>
          </aside>

          {/* Right Form Canvas */}
          <main className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-center">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export default AuthShell;
