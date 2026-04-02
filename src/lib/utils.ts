import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { differenceInDays, format, parseISO } from "date-fns";
import { fr, enUS } from "date-fns/locale";

// ── CSS class merger (Tailwind-safe) ────────────────────────────
// cn("px-4 py-2", condition && "bg-blue-500")
// Handles conflicts: cn("px-4", "px-6") → "px-6"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Pricing ─────────────────────────────────────────────────────
export function calculateRentalPrice(
  pricePerDay: number,
  startDate: string,
  endDate: string
): { totalDays: number; totalPrice: number } {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  const diffMs = end.getTime() - start.getTime();
  // Ceiling: any partial day counts as a full day
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return { totalDays: 0, totalPrice: 0 };
  return {
    totalDays: days,
    totalPrice: days * pricePerDay,
  };
}

// ── Formatting ──────────────────────────────────────────────────
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string, locale: string = "fr"): string {
  const date = parseISO(dateStr);
  // If the string has time info (contains "T"), show it
  const hasTime = dateStr.includes("T");
  const pattern = hasTime ? "d MMM yyyy 'à' HH:mm" : "d MMM yyyy";
  return format(date, pattern, {
    locale: locale === "fr" ? fr : enUS,
  });
}

// ── Category labels ─────────────────────────────────────────────
export const categoryLabels: Record<string, { en: string; fr: string }> = {
  economy: { en: "Economy", fr: "Économique" },
  compact: { en: "Compact", fr: "Compacte" },
  suv: { en: "SUV", fr: "SUV" },
  luxury: { en: "Luxury", fr: "Luxe" },
  van: { en: "Van", fr: "Utilitaire" },
};

export const transmissionLabels: Record<string, { en: string; fr: string }> = {
  manual: { en: "Manual", fr: "Manuelle" },
  automatic: { en: "Automatic", fr: "Automatique" },
};

export const fuelLabels: Record<string, { en: string; fr: string }> = {
  gasoline: { en: "Gasoline", fr: "Essence" },
  diesel: { en: "Diesel", fr: "Diesel" },
  hybrid: { en: "Hybrid", fr: "Hybride" },
  electric: { en: "Electric", fr: "Électrique" },
};

export const statusLabels: Record<string, { en: string; fr: string }> = {
  pending: { en: "Pending", fr: "En attente" },
  confirmed: { en: "Confirmed", fr: "Confirmée" },
  active: { en: "Active", fr: "Active" },
  completed: { en: "Completed", fr: "Terminée" },
  cancelled: { en: "Cancelled", fr: "Annulée" },
};
