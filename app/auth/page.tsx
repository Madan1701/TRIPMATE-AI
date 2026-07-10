import Link from "next/link";

export default function AuthPage() {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-6"
      style={{
        backgroundImage: "url('/images/auth-bg.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Glass Card */}
      <div
        className="
          relative z-10
          w-full max-w-md
          rounded-[2rem]
          border border-white/20
          bg-white/15
          p-10
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,0.25)]
        "
      >
        {/* Heading */}
        <h1
          className="
            text-5xl font-bold
            bg-gradient-to-r
            from-white
            via-slate-100
            to-cyan-100
            bg-clip-text
            text-transparent
            drop-shadow-[0_4px_20px_rgba(59,130,246,0.35)]
          "
        >
          Welcome Back
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-lg text-white/90">
          Login to continue your journey.
        </p>

        <div className="mt-8 space-y-4">
          {/* Username */}
          <input
            type="text"
            placeholder="Username / Email"
            className="
              w-full rounded-2xl
              border border-white/20
              bg-white/15
              px-4 py-4
              text-slate-100
              backdrop-blur-xl
              outline-none
              placeholder:text-slate-200/80
            "
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="
              w-full rounded-2xl
              border border-white/20
              bg-white/15
              px-4 py-4
              text-slate-100
              backdrop-blur-xl
              outline-none
              placeholder:text-slate-200/80
            "
          />

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              href="/auth/forgot-password"
              className="text-white/90 hover:text-white hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            className="
              w-full rounded-2xl
              bg-slate-900 py-4
              text-white font-semibold
              transition-all duration-300
              hover:scale-[1.02]
            "
          >
            Login
          </button>

          {/* Divider */}
          <div className="relative my-8 flex items-center justify-center">
            <div className="absolute left-0 right-0 h-px bg-white/20"></div>

            <span className="relative bg-transparent px-4 text-sm font-medium text-white/90">
              OR
            </span>
          </div>

          {/* Google Button */}
          <button
  className="
    w-full rounded-2xl
    border border-white/20
    bg-white/15
    py-4
    text-slate-100 font-semibold
    backdrop-blur-xl

    transition-all duration-300
    hover:scale-[1.02]
    hover:bg-white/25
  "
>
  Continue with Google
</button>
        </div>

        {/* Signup Link */}
        <p className="mt-8 text-center text-white/90">
          New User?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-white underline underline-offset-4"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}