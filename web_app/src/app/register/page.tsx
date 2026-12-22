
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Brand } from "@/src/app/components/brand";
import { ArrowLeft } from "lucide-react";

export default function Register() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-5 py-12 text-white">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative w-full max-w-md">

        {/* Brand */}
        <div className="mb-8">
          <Brand light />
        </div>

        {/* Back to home */}
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-300"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>

        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Set up your workspace to manage startup assessments.
        </p>

        {/* Register Form */}
        <form
          className="mt-8 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            router.push("/dashboard");
          }}
        >

          {/* Full Name */}
          <label className="block text-sm font-medium text-slate-200">
            Full name
            <input
              required
              type="text"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0F2340] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
              placeholder="Your name"
            />
          </label>

          {/* Email */}
          <label className="block text-sm font-medium text-slate-200">
            Work email
            <input
              required
              type="email"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0F2340] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
              placeholder="you@company.com"
            />
          </label>

          {/* Password */}
          <label className="block text-sm font-medium text-slate-200">
            Password
            <input
              required
              minLength={8}
              type="password"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0F2340] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
              placeholder="At least 8 characters"
            />
          </label>

          {/* Confirm Password */}
          <label className="block text-sm font-medium text-slate-200">
            Confirm password
            <input
              required
              minLength={8}
              type="password"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0F2340] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
              placeholder="Re-enter password"
            />
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-3 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500"
          >
            Create account
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-slate-400">
          Already registered?{" "}
          <Link
            href="/login"
            className="font-bold text-blue-400 transition hover:text-blue-300"
          >
            Log in
          </Link>
        </p>

        {/* Demo Notice */}
        <p className="mt-7 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200/80">
          Demo UI only: account creation and password storage are not
          implemented. Connect a secure authentication provider before
          production.
        </p>

      </div>
    </main>
  );
}
