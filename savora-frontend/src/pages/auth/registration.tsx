import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { AlertCircle, ArrowLeft, Eye, EyeOff } from "lucide-react";

import Logo from "../../components/layout/Logo";
import { useAuth } from "../../context/authContextObject";
import { getRedirectPathForRole } from "../../types/auth";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function Registration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterErrors>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { register } = useAuth();

  const validate = (): RegisterErrors => {
    const nextErrors: RegisterErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters long.";
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setApiError("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setLoading(true);

    try {
      const registeredUser = await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      navigate(getRedirectPathForRole(registeredUser.role), { replace: true });
    } catch (err: unknown) {
      const message = isAxiosError<{ detail?: string }>(err)
        ? err.response?.data?.detail || "Registration failed. Please try again."
        : "Registration failed. Please try again.";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#FAF7F0] border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-colors";

  return (
    <div className="min-h-screen bg-scallop-pattern !bg-[#FAF7F0] text-[#241811] flex flex-col items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md space-y-4">
        <div className="flex justify-start">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A3937D] hover:text-[#241811] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>
        </div>

        <main className="rounded-3xl bg-white border border-[#A3937D]/25 shadow-[0_14px_40px_-18px_rgba(36,24,17,0.14)] p-7 sm:p-9">
          <div className="text-center mb-7">
            <div className="flex justify-center">
              <Logo tone="dark" />
            </div>

            <h1 className="font-serif text-3xl sm:text-[2.15rem] font-semibold text-[#241811] mt-6 leading-tight">
              Create Your Account
            </h1>

            <p className="font-sans text-sm text-[#241811]/65 mt-1.5">
              Join Savora to manage orders and dining preferences.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            {apiError && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-red-800"
              >
                <AlertCircle
                  size={16}
                  className="text-red-700 shrink-0 mt-0.5"
                />
                <span>{apiError}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="register-name"
                className="block font-sans text-xs font-semibold text-[#241811]/85 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Aarav Kulkarni"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                className={`${inputClass} ${
                  fieldErrors.name ? "border-red-600" : ""
                }`}
              />
              {fieldErrors.name && (
                <p className="mt-1 text-xs text-red-700">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="register-email"
                className="block font-sans text-xs font-semibold text-[#241811]/85 mb-1.5"
              >
                Email
              </label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                className={`${inputClass} ${
                  fieldErrors.email ? "border-red-600" : ""
                }`}
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="register-password"
                className="block font-sans text-xs font-semibold text-[#241811]/85 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setFieldErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  aria-invalid={Boolean(fieldErrors.password)}
                  className={`${inputClass} pr-10 ${
                    fieldErrors.password ? "border-red-600" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#A3937D] hover:text-[#241811] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password ? (
                <p className="mt-1 text-xs text-red-700">
                  {fieldErrors.password}
                </p>
              ) : (
                <p className="mt-1 font-sans text-[11px] text-[#A3937D]">
                  Minimum 6 characters required.
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="register-confirmPassword"
                className="block font-sans text-xs font-semibold text-[#241811]/85 mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="register-confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setFieldErrors((prev) => ({
                      ...prev,
                      confirmPassword: undefined,
                    }));
                  }}
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  className={`${inputClass} pr-10 ${
                    fieldErrors.confirmPassword ? "border-red-600" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#A3937D] hover:text-[#241811] transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <p className="mt-1 text-xs text-red-700">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#D99A32] hover:bg-[#C28624] disabled:opacity-60 text-[#241811] py-3 px-5 font-sans text-sm font-semibold transition-colors shadow-xs"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </div>
          </form>

          <div className="mt-7 pt-5 border-t border-[#A3937D]/20 text-center">
            <p className="font-sans text-xs text-[#241811]/70">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#241811] hover:text-[#D99A32] underline underline-offset-4 transition-colors"
              >
                Sign in.
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Registration;
