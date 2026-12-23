import { Brand } from "@/app/components/brand";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Analysis",
    description:
      "Evaluate startup information using machine learning models and structured assessment data.",
  },
  {
    icon: BarChart3,
    title: "Prediction Insights",
    description:
      "Explore startup outcome predictions with clear probability scores and visual insights.",
  },
  {
    icon: Target,
    title: "Factor Analysis",
    description:
      "Understand how team, market and execution factors influence your startup assessment.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2">
            <BrainCircuit size={25} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Startup<span className="text-blue-400">Pilot</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">
            How it works
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-lg px-4 py-2 text-sm text-slate-200 hover:text-white sm:block"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold hover:bg-blue-500"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Startup Decision Support Platform
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Turn Your Startup Idea Into
            <span className="text-blue-400"> Informed Decisions.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Evaluate your startup idea through structured assessments,
            machine learning predictions and explainable insights.
            Understand your strengths and identify areas that need attention.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold hover:bg-blue-500"
            >
              Start Assessment
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-slate-700 px-6 py-3.5 font-semibold text-slate-200 hover:bg-slate-800"
            >
              Sign In
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-7 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-blue-400" />
              Structured Assessment
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-400" />
              Explainable Insights
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-blue-950/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Assessment Overview</p>
              <h2 className="mt-1 text-xl font-semibold">Startup Analysis</h2>
            </div>
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <BarChart3 size={25} />
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-950 p-5">
            <p className="text-sm text-slate-400">Prediction Preview</p>
            <div className="mt-3 flex items-end justify-between">
              <span className="text-4xl font-bold">AI Insights</span>
              <span className="text-sm text-blue-400">Illustrative UI</span>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-3/4 rounded-full bg-blue-500" />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Sample visualization only. No actual prediction is being made.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4">
              <Users className="text-blue-400" size={22} />
              <p className="mt-4 text-sm text-slate-400">Team Analysis</p>
              <p className="mt-1 font-semibold">Team Capability</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4">
              <Target className="text-blue-400" size={22} />
              <p className="mt-4 text-sm text-slate-400">Market Analysis</p>
              <p className="mt-1 font-semibold">Market Reality</p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-950 p-4">
            <p className="text-sm text-slate-400">Assessment Categories</p>
            <div className="mt-4 space-y-3">
              {["Founding Team & Leadership", "Market Understanding", "Execution & Resources"].map((item) => (
                <div key={item} className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-300">{item}</span>
                  <span className="text-blue-400">Analysis</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-slate-800 bg-slate-900/50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold text-blue-400">PLATFORM FEATURES</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Make Better Startup Decisions
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              A structured approach to understanding startup readiness
              and potential outcomes.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-700 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/60"
                >
                  <div className="inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={27} />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold text-blue-400">SIMPLE PROCESS</p>
          <h2 className="mt-4 text-3xl font-bold">
            How It Works
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              ["01", "Create Your Profile", "Register and provide your startup details."],
              ["02", "Complete Assessment", "Answer questions about your team, market and execution."],
              ["03", "Review Your Insights", "Explore your prediction and model explanations."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-2xl border border-slate-800 p-7 text-left">
                <span className="text-3xl font-bold text-blue-400">{number}</span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{description}</p>
              </div>
            ))}
          </div>

          <Link
            href="/register"
            className="mt-12 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold hover:bg-blue-500"
          >
            Get Started
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 StartupPilot. All rights reserved.</p>
          <p>Startup Outcome Prediction & Decision Support</p>
        </div>
      </footer>
    </main>
  );
}
