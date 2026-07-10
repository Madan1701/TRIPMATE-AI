"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [mobileStep, setMobileStep] = useState(false);
  const [success, setSuccess] = useState(false);

if (success) {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-6"
      style={{
        backgroundImage: "url('/images/auth-bg.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />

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
        <div className="flex flex-col items-center text-center">
          <div className="text-5xl mb-4">🎉</div>

          <h1
            className="
              text-5xl font-bold
              leading-tight
              text-slate-900
            "
          >
            Welcome to Travel
            <br />
            Buddy
          </h1>

          <p className="mt-6 text-lg text-slate-800">
            Your account has been created successfully.
          </p>

          <Link
            href="/auth"
            className="
              mt-8
              inline-flex
              items-center
              justify-center
              rounded-2xl
              bg-slate-900
              px-8
              py-4
              text-white
              font-semibold
              transition-all duration-300
              hover:scale-[1.02]
            "
          >
            Continue to Login
          </Link>
        </div>
      </div>
    </main>
  );
}

  return (
    <main
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-6"
      style={{
        backgroundImage: "url('/images/auth-bg.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />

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
        {!mobileStep ? (
          <>
            <h1
              className="
                text-4xl font-bold
                bg-gradient-to-r
                from-white
                via-slate-100
                to-cyan-100
                bg-clip-text
                text-transparent
                whitespace-nowrap
              "
            >
              Create Account
            </h1>

            <p className="mt-3 text-lg text-white/90">
              Join Travel Buddy and start your journey.
            </p>

            <div className="mt-8 space-y-4">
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

              <input
                type="password"
                placeholder="Confirm Password"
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

              <button
                onClick={() => setSuccess(true)}
                className="
                  w-full rounded-2xl
                  bg-slate-900 py-4
                  text-white font-semibold
                  transition-all duration-300
                  hover:scale-[1.02]
                "
              >
                Create Account
              </button>
            </div>

            <div className="relative my-8 flex items-center justify-center">
              <div className="absolute left-0 right-0 h-px bg-white/20"></div>

              <span className="relative px-4 text-sm font-medium text-white/90">
                OR
              </span>
            </div>

            <div className="space-y-4">
              <button
  onClick={() => setMobileStep(true)}
  className="
    w-full rounded-2xl
    border border-white/20
    bg-white/15
    py-4
    text-cyan-100 font-semibold
    backdrop-blur-xl
    transition-all duration-300
    hover:scale-[1.02]
    hover:bg-white/25
  "
>
  Continue with Mobile Number
</button>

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

            <p className="mt-8 text-center text-white/90">
              Already have an account?{" "}
              <Link
                href="/auth"
                className="font-semibold text-white underline underline-offset-4"
              >
                Login
              </Link>
            </p>
          </>
        ) : (
          <>
            <h1
              className="
                text-4xl font-bold
                bg-gradient-to-r
                from-white
                via-slate-100
                to-cyan-100
                bg-clip-text
                text-transparent
              "
            >
              Mobile Signup
            </h1>

            <p className="mt-3 text-white/90">
              Create your account using OTP verification.
            </p>

            <div className="mt-8 space-y-4">
              <input
                type="tel"
                placeholder="Mobile Number"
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

              <button
  className="
    w-full rounded-2xl
    bg-slate-900 py-4
    text-white font-semibold

    transition-all duration-300
    hover:scale-[1.02]
  ">
  Send OTP
</button>

              <input
                type="text"
                placeholder="Enter OTP"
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

              <input
                type="password"
                placeholder="Confirm Password"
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

              <button
  onClick={() => setSuccess(true)}
  className="
    w-full rounded-2xl
    bg-slate-900 py-4
    text-white font-semibold

    transition-all duration-300
    hover:scale-[1.02]
  "
>
  Create Account
</button>

              <button
                onClick={() => setMobileStep(false)}
                className="w-full text-white/80"
              >
                Back
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}