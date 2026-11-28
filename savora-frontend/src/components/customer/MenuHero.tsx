function MenuHero() {
  return (
    <header className="bg-[#FAF7F0] text-[#241811] border-b border-[#A3937D]/25 py-8 sm:py-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.34em] sm:tracking-[0.42em] font-medium text-[#A3937D]">
          SAVORA / VOLUME 01
        </p>

        <h1 className="architectural-title mt-3 text-5xl sm:text-6xl lg:text-[4.5rem] tracking-[0.16em] sm:tracking-[0.2em]">
          MENU.
        </h1>

        <div className="mt-3.5 inline-flex items-center justify-center gap-3 sm:gap-4">
          <span
            className="h-px w-7 sm:w-12 bg-[#D99A32]"
            aria-hidden="true"
          />
          <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] sm:tracking-[0.32em] text-[#241811]">
            THE DINING EDITION
          </p>
          <span
            className="h-px w-7 sm:w-12 bg-[#D99A32]"
            aria-hidden="true"
          />
        </div>
      </div>
    </header>
  );
}

export default MenuHero;
