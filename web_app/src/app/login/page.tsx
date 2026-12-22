
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";
import { Brand } from "@/src/app/components/brand";

export default function Login() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  return (
    <main className="relative grid min-h-screen overflow-hidden bg-slate-950 text-white lg:grid-cols-2">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Left Section */}
      <section className="relative hidden border-r border-white/10 bg-[#142B4A]/50 p-12 lg:flex lg:flex-col lg:justify-between">

        <Brand light />

        <div className="max-w-lg">
          <p className="eyebrow text-blue-300">
            YOUR STARTUP JOURNEY
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Make space for clearer startup decisions.
          </h1>

          <p className="mt-5 text-sm leading-7 text-blue-100/70">
            Review your startup assessment, track progress and explore
            explainable model insights.
          </p>
        </div>

        <p className="text-xs text-blue-100/50">
          VentureLens · Startup assessment platform
        </p>
      </section>

      {/* Right Section */}
      <section className="relative flex items-center justify-center px-5 py-12 sm:px-10">

        <div className="w-full max-w-md">

          <div className="mb-10 lg:hidden">
            <Brand light />
          </div>

          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-300"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>

          <h2 className="text-3xl font-bold tracking-tight text-white">
            Welcome back
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Sign in to continue to your workspace.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              router.push("/dashboard");
            }}
          >

            {/* Email */}
            <label className="block text-sm font-medium text-slate-200">
              Email address

              <input
                required
                type="email"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0F2340] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>

            {/* Password */}
            <label className="block text-sm font-medium text-slate-200">
              Password

              <span className="relative mt-2 block">
                <input
                  required
                  minLength={6}
                  type={show ? "text" : "password"}
                  className="w-full rounded-xl border border-white/10 bg-[#0F2340] px-4 py-3 pr-11 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />

                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-3 text-slate-400 transition hover:text-blue-300"
                  aria-label="Toggle password visibility"
                >
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>

            <div className="flex justify-end">
              <Link
                href="#"
                className="text-xs font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500"
            >
              Sign in
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-blue-400 transition hover:text-blue-300"
            >
              Create account
            </Link>
          </p>

          <p className="mt-8 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200/80">
            Demo UI only: authentication is not connected to a real identity
            provider yet.
          </p>

        </div>
      </section>
    </main>
  );
}
