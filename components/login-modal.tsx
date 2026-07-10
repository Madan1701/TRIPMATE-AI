"use client";

import { useState } from "react";

export default function LoginModal() {
  const [otpMode, setOtpMode] = useState(false);

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/30 bg-white/15 p-8 backdrop-blur-[30px] shadow-[0_20px_60px_rgba(31,38,135,0.15)]">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        Welcome Back
      </h2>

      <p className="mt-2 text-slate-600">
        Sign in to continue your journey.
      </p>

      {!otpMode ? (
        <div className="mt-8 space-y-4">

          {/* Google Button */}
          <button
            className="
              group relative w-full overflow-hidden
              rounded-2xl bg-white/20 px-4 py-3
              border border-white/30
              backdrop-blur-xl
              transition-all duration-500
              hover:scale-[1.02]
              hover:bg-white/30
            "
          >
            <span className="relative z-20 font-medium">
              Continue with Google
            </span>

            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>

          {/* OTP Button */}
          <button
            onClick={() => setOtpMode(true)}
            className="
              group relative w-full overflow-hidden
              rounded-2xl bg-slate-900 px-4 py-3
              text-white font-medium
              transition-all duration-500
              hover:scale-[1.02]
            "
          >
            <span className="relative z-20">
              Login with OTP
            </span>

            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>

        </div>
      ) : (
        <div className="mt-8 space-y-4">

          <input
            type="tel"
            placeholder="Enter Mobile Number"
            className="
              w-full rounded-2xl
              border border-white/30
              bg-white/20 px-4 py-3
              backdrop-blur-xl
              outline-none
            "
          />

          <button
            className="
              group relative w-full overflow-hidden
              rounded-2xl bg-slate-900 px-4 py-3
              text-white font-medium
              transition-all duration-500
              hover:scale-[1.02]
            "
          >
            Send OTP
          </button>

          <button
            onClick={() => setOtpMode(false)}
            className="w-full text-sm text-slate-600"
          >
            Back
          </button>

        </div>
      )}
    </div>
  );
}