import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-cyan-100 to-indigo-200 px-6">

      <div className="w-full max-w-md rounded-[2rem] border border-white/30 bg-white/20 p-8 backdrop-blur-[30px] shadow-[0_20px_60px_rgba(31,38,135,0.15)]">

        <h1 className="text-3xl font-bold text-slate-900">
          Reset Password
        </h1>

        <div className="mt-8 space-y-4">

          <input
            type="email"
            placeholder="Email or Mobile Number"
            className="w-full rounded-2xl border border-white/30 bg-white/20 px-4 py-3 backdrop-blur-xl outline-none"
          />

          <button className="w-full rounded-2xl bg-slate-900 py-3 text-white">
            Send Reset Link
          </button>

        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          <Link href="/auth/login" className="text-cyan-700">
            Back to Login
          </Link>
        </p>

      </div>
    </main>
  );
}