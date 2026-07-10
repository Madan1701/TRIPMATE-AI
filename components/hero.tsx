export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-200 via-cyan-100 to-indigo-200 px-6">

      {/* Background Blob 1 */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-400/40 blur-3xl"></div>

      {/* Background Blob 2 */}
      <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-blue-400/40 blur-3xl"></div>

      {/* Background Blob 3 */}
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/30 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">

        {/* Glass Card */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-white/20 p-10 md:p-16 backdrop-blur-[40px] shadow-[0_20px_60px_rgba(31,38,135,0.15)]">

          {/* Shine Layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent"></div>

          <div className="relative z-10">

            {/* Badge */}
            <span
  className="
    relative inline-flex items-center overflow-hidden
    rounded-full px-5 py-2 mb-6
    border border-white/40
    bg-white/20
    text-sm font-medium text-slate-700
    backdrop-blur-2xl
    shadow-[0_8px_32px_rgba(255,255,255,0.15)]
  "
>
  {/* Liquid Shine */}
  <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-white/10 to-transparent"></span>

  {/* Top Highlight */}
  <span className="absolute top-0 left-0 h-1/2 w-full bg-gradient-to-b from-white/30 to-transparent"></span>

  <span className="relative z-10">
    AI-Powered Travel Companion
  </span>
</span>

            {/* Heading */}
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 md:text-7xl">
              Travel Smarter with
              <span className="text-cyan-600"> Travel Buddy</span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-700 md:text-xl">
              Plan trips, track your journey, manage expenses, and receive
              AI-powered assistance anytime, anywhere.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

              <button
                className="
                  group relative overflow-hidden
                  rounded-2xl bg-slate-900 px-8 py-3 text-white
                  shadow-lg transition-all duration-500
                  hover:scale-105 hover:bg-slate-800
                  hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)]
                "
              >
                <span className="relative z-20">
                  Explore Trips
                </span>

                <div
                  className="
                    absolute -left-1/2 top-0 h-full w-1/3
                    rotate-12
                    bg-gradient-to-r
                    from-transparent via-white/50 to-transparent
                    opacity-0
                    transition-all duration-700
                    group-hover:left-[120%]
                    group-hover:opacity-100
                  "
                />

                <div
                  className="
                    absolute top-0 left-0 h-1/2 w-full
                    bg-gradient-to-b
                    from-white/20 to-transparent
                    opacity-60
                  "
                />
              </button>

              <button
                className="
                  group relative overflow-hidden
                  rounded-2xl border border-white/40
                  bg-white/20 px-8 py-3 text-slate-700
                  backdrop-blur-xl
                  transition-all duration-500
                  hover:scale-105 hover:bg-white/30
                  hover:shadow-[0_10px_40px_rgba(255,255,255,0.25)]
                "
              >
                <span className="relative z-20 font-medium">
                  Plan with AI
                </span>

                <div
                  className="
                    absolute -left-1/2 top-0 h-full w-1/3
                    rotate-12
                    bg-gradient-to-r
                    from-transparent via-white/70 to-transparent
                    opacity-0
                    transition-all duration-700
                    group-hover:left-[120%]
                    group-hover:opacity-100
                  "
                />

                <div
                  className="
                    absolute top-0 left-0 h-1/2 w-full
                    bg-gradient-to-b
                    from-white/30 to-transparent
                    opacity-60
                  "
                />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}