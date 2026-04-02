"use client";

import { useState, useMemo } from "react";
import { CalendarDays, Clock, User, Phone, Mail, MessageSquare, Check, Loader2, AlertCircle } from "lucide-react";
import { formatCurrency, calculateRentalPrice } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";
import type { Car } from "@/db/schema";

const MIN_RENTAL_DAYS = 3;

const TIME_OPTIONS = Array.from({ length: 28 }, (_, i) => {
  const totalMinutes = 8 * 60 + i * 30;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const value = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  return { value, label: value };
});

export function BookingForm({ car }: { car: Car }) {
  const { t } = useLocale();
  const today = new Date().toISOString().split("T")[0];

  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("09:00");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("09:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ id: number } | null>(null);
  const [error, setError] = useState("");

  const startDatetime = pickupDate ? `${pickupDate}T${pickupTime}` : "";
  const endDatetime = returnDate ? `${returnDate}T${returnTime}` : "";

  const minReturnDate = useMemo(() => {
    if (!pickupDate) return today;
    const d = new Date(pickupDate);
    d.setDate(d.getDate() + MIN_RENTAL_DAYS);
    return d.toISOString().split("T")[0];
  }, [pickupDate, today]);

  const pricing = startDatetime && endDatetime
    ? calculateRentalPrice(car.pricePerDay, startDatetime, endDatetime) : null;

  const durationTooShort = useMemo(() => {
    if (!startDatetime || !endDatetime) return false;
    return (new Date(endDatetime).getTime() - new Date(startDatetime).getTime()) / (1000 * 60 * 60 * 24) < MIN_RENTAL_DAYS;
  }, [startDatetime, endDatetime]);

  const canSubmit = pickupDate && returnDate && name && phone && whatsappConsent && !durationTooShort && !submitting;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carId: car.id, customerName: name, customerPhone: phone,
          customerEmail: email || undefined, startDate: startDatetime,
          endDate: endDatetime, whatsappConsent: true, notes: notes || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || t("booking.error.failed")); return; }
      setSuccess({ id: data.id });
    } catch {
      setError(t("booking.error.network"));
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <Check className="h-7 w-7 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-green-900">{t("booking.success.title")}</h3>
        <p className="mt-2 text-sm text-green-700">{t("booking.success.ref")} : <span className="font-mono font-bold">#{success.id}</span></p>
        <p className="mt-2 text-sm text-green-700">{t("booking.success.contact")} <span className="font-medium">{phone}</span></p>
      </div>
    );
  }

  const inputClass = "w-full rounded-xl border border-slate-300 px-3.5 py-3 text-base leading-tight focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-shadow";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">{t("booking.title")}</h3>
      <p className="text-xs text-slate-500">
        {t("booking.minDuration")} : <span className="font-semibold text-slate-700">{MIN_RENTAL_DAYS} {t("booking.days")}</span>
      </p>

      {/* Pickup */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-2">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
          <CalendarDays className="h-4 w-4 text-blue-500" /> {t("booking.pickup")}
        </p>
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <label className="mb-1 block text-xs font-medium text-slate-500">{t("booking.date")}</label>
            <input type="date" required min={today} value={pickupDate}
              onChange={(e) => { setPickupDate(e.target.value); if (returnDate && e.target.value >= returnDate) setReturnDate(""); }}
              className={inputClass} />
          </div>
          <div className="col-span-2">
            <label className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-500"><Clock className="h-3 w-3" /> {t("booking.time")}</label>
            <select value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className={`${inputClass} bg-white appearance-none`}>
              {TIME_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Return */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-2">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
          <CalendarDays className="h-4 w-4 text-blue-500" /> {t("booking.return")}
        </p>
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <label className="mb-1 block text-xs font-medium text-slate-500">{t("booking.date")}</label>
            <input type="date" required min={minReturnDate} value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)} className={inputClass} />
          </div>
          <div className="col-span-2">
            <label className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-500"><Clock className="h-3 w-3" /> {t("booking.time")}</label>
            <select value={returnTime} onChange={(e) => setReturnTime(e.target.value)} className={`${inputClass} bg-white appearance-none`}>
              {TIME_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      {durationTooShort && (
        <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3.5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="text-sm text-amber-700">{t("booking.minWarning")}</p>
        </div>
      )}

      {pricing && pricing.totalDays > 0 && !durationTooShort && (
        <div className="rounded-2xl bg-blue-50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">
              {formatCurrency(car.pricePerDay)} × {pricing.totalDays} {t("booking.days")}
            </span>
            <span className="text-xl font-bold text-blue-700">{formatCurrency(pricing.totalPrice)}</span>
          </div>
          <p className="mt-1 text-xs text-blue-600">{t("booking.payOnPickup")}</p>
        </div>
      )}

      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-700">{t("booking.yourInfo")}</p>
        <div className="relative"><User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input type="text" required placeholder={t("booking.fullName")} value={name} onChange={(e) => setName(e.target.value)} className={`${inputClass} pl-10`} /></div>
        <div className="relative"><Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input type="tel" required placeholder={t("booking.phone")} value={phone} onChange={(e) => setPhone(e.target.value)} className={`${inputClass} pl-10`} /></div>
        <div className="relative"><Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input type="email" placeholder={t("booking.email")} value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputClass} pl-10`} /></div>
        <div className="relative"><MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <textarea placeholder={t("booking.notes")} rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={`${inputClass} pl-10`} /></div>
      </div>

      <label className="flex items-start gap-3 cursor-pointer rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
        <input type="checkbox" checked={whatsappConsent} onChange={(e) => setWhatsappConsent(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 rounded border-slate-300 text-green-600 focus:ring-green-500" />
        <div>
          <p className="text-sm font-medium text-slate-700">{t("booking.whatsappTitle")}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{t("booking.whatsappDesc")}</p>
        </div>
      </label>

      {error && <p className="rounded-xl bg-red-50 p-3.5 text-sm text-red-600">{error}</p>}

      <button type="submit" disabled={!canSubmit}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-4 text-base font-semibold text-white transition-colors hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50">
        {submitting ? (<><Loader2 className="h-5 w-5 animate-spin" /> {t("booking.submitting")}</>) : t("booking.submit")}
      </button>

      {!whatsappConsent && name && phone && pickupDate && returnDate && !durationTooShort && (
        <p className="text-center text-xs text-amber-600">{t("booking.whatsappHint")}</p>
      )}
    </form>
  );
}
