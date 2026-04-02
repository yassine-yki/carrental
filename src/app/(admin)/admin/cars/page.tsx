"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Loader2, Car } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";
import type { Car as CarType } from "@/db/schema";

export default function AdminCarsPage() {
  const { t } = useLocale();
  const [carsList, setCarsList] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => { fetch("/api/admin/cars").then((r) => r.json()).then(setCarsList).catch(console.error).finally(() => setLoading(false)); }, []);

  async function handleDelete(id: number) {
    if (!confirm(t("admin.cars.confirmDelete"))) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/admin/cars/${id}`, { method: "DELETE" });
      if (res.ok) setCarsList((prev) => prev.filter((c) => c.id !== id));
      else { const data = await res.json(); alert(data.error || t("admin.cars.deleteError")); }
    } catch { alert(t("booking.error.network")); } finally { setDeleting(null); }
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-slate-400" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{t("admin.cars.title")}</h1>
          <p className="mt-1 text-sm text-slate-500">{carsList.length} {t("admin.cars.title").toLowerCase()}</p>
        </div>
        <Link href="/admin/cars/new" className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
          <Plus className="h-4 w-4" /> {t("admin.cars.add")}
        </Link>
      </div>
      {carsList.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center">
          <Car className="h-12 w-12 text-slate-300" />
          <p className="mt-4 text-sm text-slate-500">{t("admin.cars.none")}</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {carsList.map((car) => (
            <div key={car.id} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {car.imageUrl ? <img src={car.imageUrl} alt={`${car.brand} ${car.model}`} className="h-full w-full object-cover" />
                  : <div className="flex h-full items-center justify-center text-slate-300"><Car className="h-6 w-6" /></div>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{car.brand} {car.model} ({car.year})</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-blue-600">{formatCurrency(car.pricePerDay)}/{t("cars.perDay").replace("/", "")}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    car.status === "available" ? "bg-green-50 text-green-700" : car.status === "maintenance" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-500"
                  }`}>{t(`admin.cars.${car.status}`)}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Link href={`/admin/cars/${car.id}/edit`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600">
                  <Pencil className="h-4 w-4" />
                </Link>
                <button onClick={() => handleDelete(car.id)} disabled={deleting === car.id}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50">
                  {deleting === car.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
