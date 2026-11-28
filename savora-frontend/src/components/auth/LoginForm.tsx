import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../context/authContextObject";
import { getRedirectPathForRole } from "../../types/auth";

interface LoginErrors {
  email?: string;
  password?: string;
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginErrors>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const validate = (): LoginErrors => {
    const nextErrors: LoginErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Please enter your password.";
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
      const authenticatedUser = await login({
        email: email.trim(),
        password,
      });

      const state = location.state as { from?: string } | null;
      const requestedFrom = state?.from;
      const canReturnToCustomerRoute =
        authenticatedUser.role === "customer" &&
        typeof requestedFrom === "string" &&
        ["/dashboard", "/orders", "/profile"].includes(requestedFrom);

      const destination = canReturnToCustomerRoute
        ? requestedFrom
        : getRedirectPathForRole(authenticatedUser.role);

      navigate(destination, { replace: true });
    } catch (err: unknown) {
      const message = isAxiosError<{ detail?: string }>(err)
        ? err.response?.data?.detail || "Login failed. Please try again."
        : "Login failed. Please try again.";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl bg-[#FAF7F0] border border-[#A3937D]/35 px-3.5 py-2.5 text-sm text-[#241811] placeholder:text-[#A3937D] focus:outline-none focus:bg-white focus:border-[#D99A32] focus:ring-2 focus:ring-[#D99A32]/25 transition-colors";

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      {apiError && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-red-800"
        >
          <AlertCircle size={16} className="text-red-700 shrink-0 mt-0.5" />
          <span>{apiError}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="login-email"
          className="block font-sans text-xs font-semibold text-[#241811]/85 mb-1.5"
        >
          Email
        </label>

        <input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setFieldErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(fieldErrors.email)}
          className={`${inputClass} ${fieldErrors.email ? "border-red-600" : ""}`}
        />
        {fieldErrors.email && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label
            htmlFor="login-password"
            className="block font-sans text-xs font-semibold text-[#241811]/85"
          >
            Password
          </label>

          <Link
            to="/forgot-password"
            className="font-sans text-xs font-medium text-[#A3937D] hover:text-[#241811] transition-colors"
          >
            Forgot Password?
          </Link>
        </div>

        <div className="relative">
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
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
        {fieldErrors.password && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#D99A32] hover:bg-[#C28624] disabled:opacity-60 text-[#241811] py-3 px-5 font-sans text-sm font-semibold transition-colors shadow-xs"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}

export default LoginForm;
