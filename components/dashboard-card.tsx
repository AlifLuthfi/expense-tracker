import type { ReactNode } from "react";

export function DashboardCard({
  title,
  value,
  bonus,
  icon,
}: {
  title: string;
  value: string;
  bonus?: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      {bonus ? <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{bonus}</p> : null}
    </div>
  );
}
