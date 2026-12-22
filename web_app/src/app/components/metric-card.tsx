import { ReactNode } from "react";

type MetricCardProps = {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  iconClass?: string;
};

export function MetricCard({
  title,
  value,
  description,
  icon,
  iconClass = "bg-blue-50 text-blue-700"
}: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${iconClass}`}>{icon}</div>
      </div>

      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}