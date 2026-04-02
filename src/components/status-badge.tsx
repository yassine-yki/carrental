"use client";

import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  active: "bg-green-50 text-green-700 border-green-200",
  completed: "bg-slate-50 text-slate-600 border-slate-200",
  cancelled: "bg-red-50 text-red-600 border-red-200",
};

export function StatusBadge({ status }: { status: string }) {
  const { t } = useLocale();

  return (
    <span className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
      statusStyles[status] ?? "bg-slate-50 text-slate-600 border-slate-200"
    )}>
      {t(`status.${status}`)}
    </span>
  );
}
