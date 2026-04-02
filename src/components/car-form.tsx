"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import type { Car } from "@/db/schema";

export function CarForm({ car }: { car?: Car }) {
  const router = useRouter();
  const { t } = useLocale();
  const isEdit = !!car;

  const [form, setForm] = useState({
    brand: car?.brand ?? "", model: car?.model ?? "", year: car?.year ?? new Date().getFullYear(),
    category: car?.category ?? "economy", seats: car?.seats ?? 5, transmission: car?.transmission ?? "manual",
    fuelType: car?.fuelType ?? "gasoline", pricePerDay: car?.pricePerDay ?? 300,
    status: car?.status ?? "available", imageUrl: car?.imageUrl ?? "", description: car?.description ?? "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function update(field: string, value: string | number) { setForm((prev) => ({ ...prev, [field]: value })); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setSubmitting(true);
    try {
      const url = isEdit ? `/api/admin/cars/${car.id}` : "/api/admin/cars";
      const res = await fetch(url, { method: isEdit ? "PUT" : "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, year: Number(form.year), seats: Number(form.seats), pricePerDay: Number(form.pricePerDay) }) });
      if (!res.ok) { const data = await res.json(); setError(data.error || t("booking.error.failed")); return; }
      router.push("/admin/cars"); router.refresh();
    } catch { setError(t("booking.error.network")); } finally { setSubmitting(false); }
  }

  const inputClass = "w-full rounded-xl border border-slate-300 px-3.5 py-3 text-base focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div><label className={labelClass}>{t("admin.carForm.brand")}</label>
          <input required value={form.brand} onChange={(e) => update("brand", e.target.value)} placeholder="Toyota" className={inputClass} /></div>
        <div><label className={labelClass}>{t("admin.carForm.model")}</label>
          <input required value={form.model} onChange={(e) => update("model", e.target.value)} placeholder="Corolla" className={inputClass} /></div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div><label className={labelClass}>{t("admin.carForm.year")}</label>
          <input type="number" required min={2000} max={new Date().getFullYear() + 1} value={form.year} onChange={(e) => update("year", e.target.value)} className={inputClass} /></div>
        <div><label className={labelClass}>{t("admin.carForm.seats")}</label>
          <input type="number" required min={2} max={12} value={form.seats} onChange={(e) => update("seats", e.target.value)} className={inputClass} /></div>
        <div><label className={labelClass}>{t("admin.carForm.price")}</label>
          <input type="number" required min={1} value={form.pricePerDay} onChange={(e) => update("pricePerDay", e.target.value)} className={inputClass} /></div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div><label className={labelClass}>{t("admin.carForm.category")}</label>
          <select value={form.category} onChange={(e) => update("category", e.target.value)} className={`${inputClass} bg-white`}>
            {["economy","compact","suv","luxury","van"].map((c) => <option key={c} value={c}>{t(`category.${c}`)}</option>)}
          </select></div>
        <div><label className={labelClass}>{t("admin.carForm.transmission")}</label>
          <select value={form.transmission} onChange={(e) => update("transmission", e.target.value)} className={`${inputClass} bg-white`}>
            {["manual","automatic"].map((tr) => <option key={tr} value={tr}>{t(`transmission.${tr}`)}</option>)}
          </select></div>
        <div><label className={labelClass}>{t("admin.carForm.fuel")}</label>
          <select value={form.fuelType} onChange={(e) => update("fuelType", e.target.value)} className={`${inputClass} bg-white`}>
            {["gasoline","diesel","hybrid","electric"].map((f) => <option key={f} value={f}>{t(`fuel.${f}`)}</option>)}
          </select></div>
      </div>
      <div><label className={labelClass}>{t("admin.carForm.status")}</label>
        <select value={form.status} onChange={(e) => update("status", e.target.value)} className={`${inputClass} bg-white`}>
          {["available","maintenance","retired"].map((s) => <option key={s} value={s}>{t(`admin.cars.${s}`)}</option>)}
        </select></div>
      <div><label className={labelClass}>{t("admin.carForm.imageUrl")}</label>
        <input type="url" value={form.imageUrl} onChange={(e) => update("imageUrl", e.target.value)} placeholder="https://..." className={inputClass} />
        <p className="mt-1 text-xs text-slate-400">{t("admin.carForm.imageHint")}</p></div>
      <div><label className={labelClass}>{t("admin.carForm.description")}</label>
        <textarea rows={3} value={form.description} onChange={(e) => update("description", e.target.value)} placeholder={t("admin.carForm.descPlaceholder")} className={inputClass} /></div>
      {error && <p className="rounded-xl bg-red-50 p-3.5 text-sm text-red-600">{error}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={submitting}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-base font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />} {isEdit ? t("admin.carForm.save") : t("admin.carForm.create")}
        </button>
        <button type="button" onClick={() => router.back()}
          className="rounded-xl border border-slate-300 px-5 py-3 text-base font-medium text-slate-600 hover:bg-slate-50">
          {t("admin.carForm.cancel")}
        </button>
      </div>
    </form>
  );
}
