import { Link } from "react-router-dom";

function LoginFooter() {
  return (
    <div className="mt-7 pt-5 border-t border-[#A3937D]/20 text-center">
      <p className="font-sans text-xs text-[#241811]/70">
        New to Savora?{" "}
        <Link
          to="/register"
          className="font-semibold text-[#241811] hover:text-[#D99A32] underline underline-offset-4 transition-colors"
        >
          Create an account.
        </Link>
      </p>
    </div>
  );
}

export default LoginFooter;
