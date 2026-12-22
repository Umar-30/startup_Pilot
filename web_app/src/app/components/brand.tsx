import Link from "next/link";
import { Activity } from "lucide-react";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
        <Activity size={22} />
      </div>

      <div>
        <p className={`text-lg font-bold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
          Startup<span className="text-blue-600">Pilot</span>
        </p>
        <p className={`text-[10px] font-medium uppercase tracking-[0.18em] ${light ? "text-blue-100" : "text-slate-500"}`}>
          Outcome Intelligence
        </p>
      </div>
    </Link>
  );
}