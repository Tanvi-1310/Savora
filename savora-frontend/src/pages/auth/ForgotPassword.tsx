import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";

import AuthShell from "../../components/auth/AuthShell";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");
    setSubmittedEmail(trimmed);
  };

  return (
    <AuthShell
      eyebrow="Savora / Account Recovery"
      editorialTitle={
        <>
          Regain access{" "}
          <span className="italic text-[#D99A32]">smoothly.</span>
        </>
      }
      editorialDescription="Preview the password recovery workflow for your Savora account in this local session environment."
    >
      <div className="mb-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.22em] font-semibold text-[#D99A32]">
          Password Assistance
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241811] mt-1.5 leading-tight">
          Forgot Password
        </h1>
        <p className="text-sm text-[#241811]/70 mt-1.5">
          Enter the email associated with your Savora account below.
        </p>
      </div>

      {/* Explicit Demo Limitation Notice */}
      <div className="mb-6 rounded-2xl bg-[#241811] text-[#F5F0E5] p-4 flex items-start gap-3 text-xs leading-relaxed">
        <Info size={17} className="text-[#D99A32] shrink-0 mt-0.5" />
        <div>
          <p className="uppercase tracking-[0.14em] font-semibold text-[#D99A32]">
            Demo Preview Notice
          </p>
          <p className="text-[#F5F0E5]/85 mt-1">
            Password recovery is currently a local demo preview. The backend
            does not include a password-reset or email-delivery endpoint yet.
          </p>
        </div>
      </div>

      {submittedEmail ? (
        <div className="rounded-2xl bg-[#F5F0E5] border border-[#A5A68C]/60 p-6 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={22}
              className="text-[#6F7356] shrink-0 mt-0.5"
            />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#241811]">
                Recovery Request Previewed
              </h2>
              <p className="text-sm text-[#241811]/80 mt-1.5 leading-relaxed">
                Recovery preview recorded locally for{" "}
                <span className="font-semibold text-[#241811]">
                  {submittedEmail}
                </span>
                . Because no password-reset backend endpoint is active, no email
                was sent.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              to="/login"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Sign In</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setSubmittedEmail(null);
                setEmail("");
              }}
              className="flex-1 rounded-full border border-[#241811]/30 hover:border-[#241811] hover:bg-white text-[#241811] px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              Try Another Email
            </button>
          </div>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              htmlFor="forgot-email"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#241811]/80 mb-1.5"
            >
              Account Email Address *
            </label>

            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError("");
              }}
              aria-invalid={Boolean(emailError)}
              className={`w-full min-w-0 rounded-xl bg-[#F5F0E5]/85 border border-[#A3937D]/40 px-4 py-3 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-all ${
                emailError ? "border-red-600" : ""
              }`}
            />
            {emailError && (
              <p className="mt-1 text-xs text-red-700">{emailError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A32] hover:bg-[#C28624] text-[#241811] py-3.5 px-6 text-xs uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm"
          >
            <span>Preview Recovery Request</span>
            <ArrowRight size={15} />
          </button>
        </form>
      )}

      <div className="mt-7 pt-5 border-t border-[#A3937D]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#241811]/75">
        <span>Remembered your password?</span>
        <Link
          to="/login"
          className="font-semibold uppercase tracking-[0.14em] text-[#241811] hover:text-[#D99A32] transition-colors"
        >
          Back to Sign In →
        </Link>
      </div>
    </AuthShell>
  );
}

export default ForgotPassword;
