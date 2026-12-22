import Link from "next/link";
import { AppShell } from "@/src/app/components/app-shell";
import { MetricCard } from "@/src/app/components/metric-card";
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Clock3,
  Plus,
  TrendingUp
} from "lucide-react";

export default function Dashboard() {
  return (
    <AppShell title="Dashboard">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy">
            Welcome back, Founder.
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here's an overview of your startup assessment workspace.
          </p>
        </div>

        <Link href="/assessment" className="btn-primary">
          <Plus size={17} />
          Start new assessment
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total assessments"
          value="03"
          description="Across your workspace"
          icon={<ClipboardCheck size={19} />}
        />

        <MetricCard
          title="Completed"
          value="02"
          description="Ready to review"
          icon={<TrendingUp size={19} />}
          iconClass="bg-emerald-50 text-emerald-700"
        />

        <MetricCard
          title="In progress"
          value="01"
          description="Draft saved locally"
          icon={<Clock3 size={19} />}
          iconClass="bg-amber-50 text-amber-700"
        />

        <MetricCard
          title="Latest status"
          value="Ready"
          description="Demo result available"
          icon={<Activity size={19} />}
          iconClass="bg-slate-100 text-slate-700"
        />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_.8fr]">
        <section className="surface p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-navy">Recent assessments</h2>
              <p className="mt-1 text-xs text-slate-500">
                Your latest startup reviews
              </p>
            </div>

            <Link
              href="/history"
              className="text-xs font-bold text-blue-700"
            >
              View history
              <ArrowRight className="ml-1 inline" size={14} />
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-slate-100 text-xs text-slate-400">
                <tr>
                  <th className="pb-3 font-semibold">STARTUP</th>
                  <th className="pb-3 font-semibold">DATE</th>
                  <th className="pb-3 font-semibold">STATUS</th>
                  <th className="pb-3 font-semibold">OUTCOME</th>
                  <th />
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-4 font-semibold text-slate-800">
                    Northstar Labs
                  </td>
                  <td className="py-4 text-slate-500">21 Dec 2026</td>
                  <td className="py-4">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      Completed
                    </span>
                  </td>
                  <td className="py-4 text-slate-600">Sample · Success</td>
                  <td className="py-4">
                    <Link
                      href="/results/demo-001"
                      className="font-semibold text-blue-700"
                    >
                      View
                    </Link>
                  </td>
                </tr>

                <tr>
                  <td className="py-4 font-semibold text-slate-800">
                    Orbit Commerce
                  </td>
                  <td className="py-4 text-slate-500">18 Dec 2026</td>
                  <td className="py-4">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      Completed
                    </span>
                  </td>
                  <td className="py-4 text-slate-500">—</td>
                  <td className="py-4 text-slate-400">—</td>
                </tr>

                <tr>
                  <td className="py-4 font-semibold text-slate-800">
                    Project Cedar
                  </td>
                  <td className="py-4 text-slate-500">20 Dec 2026</td>
                  <td className="py-4">
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                      Draft
                    </span>
                  </td>
                  <td className="py-4 text-slate-500">Pending</td>
                  <td className="py-4">
                    <Link
                      href="/assessment"
                      className="font-semibold text-blue-700"
                    >
                      Resume
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="surface p-6">
          <p className="eyebrow">GET STARTED</p>
          <h2 className="mt-3 text-xl font-bold text-navy">
            Build a clearer picture of your startup.
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Complete a guided assessment across team, market and execution
            foundations.
          </p>

          <div className="mt-5 rounded-xl bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-900">
              <ClipboardCheck size={17} />
              13 assessment indicators
            </div>
            <p className="mt-1 text-xs leading-5 text-blue-800/70">
              Questions focus on the startup's first 12 months after founding.
            </p>
          </div>

          <Link href="/assessment" className="btn-primary mt-5 w-full">
            Start assessment
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>

      <p className="mt-6 text-xs text-slate-400">
        Dashboard figures and assessment rows shown here are illustrative
        demo content.
      </p>
    </AppShell>
  );
}