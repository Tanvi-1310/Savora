import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import LoginHeader from "../../components/auth/LoginHeader";
import LoginForm from "../../components/auth/LoginForm";
import LoginFooter from "../../components/auth/LoginFooter";

function Login() {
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
          <LoginHeader />
          <LoginForm />
          <LoginFooter />
        </main>
      </div>
    </div>
  );
}

export default Login;
