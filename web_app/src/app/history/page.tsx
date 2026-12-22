import Link from "next/link";
import { AppShell } from "@/src/app/components/app-shell";
import { Search, SlidersHorizontal } from "lucide-react";

export default function History() {
  return (
    <AppShell title="Assessment history">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1 className="mt-2 text-3xl font-bold text-navy">
            Assessment history
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review and continue your startup assessments.
          </p>
        </div>

        <Link href="/assessment" className="btn-primary">
          New assessment
        </Link>
      </div>

      <div className="surface mt-7 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={16}
            />
            <input
              className="field pl-9"
              placeholder="Search startups..."
            />
          </div>

          <button className="btn-secondary">
            <SlidersHorizontal size={15} />
            Filter
          </button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="border-b border-slate-100 text-[10px] tracking-wider text-slate-400">
              <tr>
                <th className="pb-3">ASSESSMENT</th>
                <th className="pb-3">DATE</th>
                <th className="pb-3">STATUS</th>
                <th className="pb-3">RESULT</th>
                <th className="pb-3">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-4 font-semibold">Northstar Labs</td>
                <td className="py-4 text-slate-500">21 Dec 2026</td>
                <td className="py-4">
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">
                    Completed
                  </span>
                </td>
                <td className="py-4 text-slate-600">Demo · Success</td>
                <td className="py-4">
                  <Link
                    href="/results/demo-001"
                    className="font-semibold text-blue-700"
                  >
                    View report
                  </Link>
                </td>
              </tr>

              <tr>
                <td className="py-4 font-semibold">Orbit Commerce</td>
                <td className="py-4 text-slate-500">18 Dec 2026</td>
                <td className="py-4">
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">
                    Completed
                  </span>
                </td>
                <td className="py-4 text-slate-500">Not connected</td>
                <td className="py-4 text-slate-400">—</td>
              </tr>

              <tr>
                <td className="py-4 font-semibold">Project Cedar</td>
                <td className="py-4 text-slate-500">20 Dec 2026</td>
                <td className="py-4">
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-700">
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

        <p className="mt-4 text-xs text-slate-400">
          Sample rows for layout preview. Connect the assessment history API
          to display real records.
        </p>
      </div>
    </AppShell>
  );
}