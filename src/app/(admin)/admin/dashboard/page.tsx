"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock, DollarSign, Car, Loader2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

export default function AdminDashboard() {
  const { t } = useLocale();
  const [stats, setStats] = useState<{ totalBookings: number; pendingBookings: number; revenue: number; activeCars: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats").then((r) => r.json()).then(setStats).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-slate-400" /></div>;
  if (!stats) return null;

  const cards = [
    { label: t("admin.stats.totalBookings"), value: String(stats.totalBookings), icon: CalendarDays, color: "bg-blue-50 text-blue-600" },
    { label: t("admin.stats.pending"), value: String(stats.pendingBookings), icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: t("admin.stats.revenue"), value: formatCurrency(stats.revenue), icon: DollarSign, color: "bg-green-50 text-green-600" },
    { label: t("admin.stats.activeCars"), value: String(stats.activeCars), icon: Car, color: "bg-violet-50 text-violet-600" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900">{t("admin.stats.title")}</h1>
      <p className="mt-1 text-sm text-slate-500">{t("admin.stats.subtitle")}</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{card.label}</p>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.color}`}><card.icon className="h-4 w-4" /></div>
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
