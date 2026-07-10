
import Link from "next/link";

export default function Navbar() {
  const navItemClass = `
    group relative overflow-hidden
    rounded-full px-6 py-3
    border border-transparent
    bg-transparent
    backdrop-blur-none
    transition-all duration-500 ease-out
    hover:bg-white/30
    hover:border-white/50
    hover:backdrop-blur-[30px]
    hover:shadow-[0_8px_32px_rgba(255,255,255,0.25)]
    hover:scale-110
  `;

  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[92%] max-w-7xl -translate-x-1/2 rounded-[2rem] border border-white/30 bg-white/15 backdrop-blur-[30px] shadow-[0_8px_32px_rgba(31,38,135,0.12)]">
      <div className="flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/90 px-5 py-2.5 backdrop-blur-[30px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-105">

          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-transparent" />

          <div className="absolute top-0 left-0 h-1/2 w-full bg-gradient-to-b from-white/10 to-transparent" />

          <h1 className="relative z-20 text-xl font-bold tracking-tight text-white">
            Travel Buddy
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-2">

          <Link href="/" className={navItemClass}>
            <span className="relative z-20 font-medium text-slate-800">
              Explore
            </span>

            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div
              className="
                absolute -left-1/2 top-0
                h-full w-1/3
                rotate-12
                bg-gradient-to-r
                from-transparent
                via-white/80
                to-transparent
                opacity-0
                transition-all duration-700
                group-hover:left-[120%]
                group-hover:opacity-100
              "
            />
          </Link>

        <Link href="/ai-planner" className={navItemClass}>
            <span className="relative z-20 font-medium text-slate-800">
              AI Planner
            </span>

            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div
              className="
                absolute -left-1/2 top-0
                h-full w-1/3
                rotate-12
                bg-gradient-to-r
                from-transparent
                via-white/80
                to-transparent
                opacity-0
                transition-all duration-700
                group-hover:left-[120%]
                group-hover:opacity-100
              "
            />
          </Link>

          <Link href="/auth" className={navItemClass}>
            <span className="relative z-20 font-medium text-slate-800">
              Login
            </span>

            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div
              className="
                absolute -left-1/2 top-0
                h-full w-1/3
                rotate-12
                bg-gradient-to-r
                from-transparent
                via-white/80
                to-transparent
                opacity-0
                transition-all duration-700
                group-hover:left-[120%]
                group-hover:opacity-100
              "
            />
          </Link>

        </div>
      </div>
    </nav>
  );
}

