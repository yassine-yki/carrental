"use client";

import { useEffect, useState } from "react";
import { Loader2, Phone, Mail } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import { useLocale } from "@/lib/locale-context";

interface BookingRow {
  id: number; carBrand: string | null; carModel: string | null; customerName: string;
  customerPhone: string; customerEmail: string | null; startDate: string; endDate: string;
  totalDays: number; totalPrice: number; status: string; createdAt: string;
}

const statuses = ["pending", "confirmed", "active", "completed", "cancelled"];

export default function AdminBookingsPage() {
  const { t, locale } = useLocale();
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<number | null>(null);

  useEffect(() => { fetch("/api/admin/bookings").then((r) => r.json()).then(setBookings).catch(console.error).finally(() => setLoading(false)); }, []);

  async function updateStatus(id: number, status: string) {
    setUpdating(id);
    try {
      const res = await fetch("/api/admin/bookings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
      if (res.ok) setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    } catch (e) { console.error(e); } finally { setUpdating(null); }
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-slate-400" /></div>;

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900">{t("admin.bookings.title")}</h1>
      <p className="mt-1 text-sm text-slate-500">{bookings.length} {t("admin.bookings.title").toLowerCase()}</p>
      {bookings.length === 0 ? (
        <div className="mt-12 text-center text-sm text-slate-400">{t("admin.bookings.none")}</div>
      ) : (
        <div className="mt-6 space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">#{b.id}</span>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{b.customerName}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{b.customerPhone}</span>
                    {b.customerEmail && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{b.customerEmail}</span>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{formatCurrency(b.totalPrice)}</p>
                  <p className="text-xs text-slate-400">{b.totalDays}{locale === "fr" ? "j" : "d"}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <div className="text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{b.carBrand} {b.carModel}</span>{" · "}
                  {formatDate(b.startDate, locale)} → {formatDate(b.endDate, locale)}
                </div>
                <select value={b.status} onChange={(e) => updateStatus(b.id, e.target.value)} disabled={updating === b.id}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 disabled:opacity-50">
                  {statuses.map((s) => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
