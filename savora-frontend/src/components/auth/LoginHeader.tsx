import Logo from "../layout/Logo";

function LoginHeader() {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center">
        <Logo tone="dark" />
      </div>

      <h1 className="font-serif text-3xl sm:text-[2.15rem] font-semibold text-[#241811] mt-6 leading-tight">
        Welcome Back
      </h1>

      <p className="font-sans text-sm text-[#241811]/65 mt-1.5">
        Sign in to continue to Savora.
      </p>
    </div>
  );
}

export default LoginHeader;
