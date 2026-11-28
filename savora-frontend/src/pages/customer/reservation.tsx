import Navbar from "../../components/layout/Navbar";
import ReservationForm from "../../components/customer/ReservationForm";

function Reservation() {
  return (
    <div className="min-h-screen flex flex-col bg-scallop-pattern text-[#241811] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Compact Architectural Heading Area */}
        <header className="bg-[#FAF7F0] text-[#241811] border-b border-[#A3937D]/25 py-8 sm:py-10">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
            <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.38em] font-medium text-[#A3937D]">
              SAVORA / DINING EXPERIENCE
            </p>

            <h1 className="architectural-title mt-3 text-[1.95rem] sm:text-5xl lg:text-[4rem] tracking-[0.11em] sm:tracking-[0.15em]">
              RESERVATIONS.
            </h1>

            <div className="mt-3.5 inline-flex items-center justify-center gap-3 sm:gap-4">
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
              <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#241811]">
                THE ART OF GATHERING
              </p>
              <span
                className="h-px w-7 sm:w-12 bg-[#D99A32]"
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        {/* Asymmetric Single Reservation Card */}
        <section
          aria-label="Table reservation form"
          className="py-10 sm:py-14 px-4 sm:px-8"
        >
          <ReservationForm />
        </section>
      </main>
    </div>
  );
}

export default Reservation;
