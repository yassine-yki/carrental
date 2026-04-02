"use client";

import Link from "next/link";
import { Car, Users, Fuel, Settings } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";
import type { Car as CarType } from "@/db/schema";

interface CarCardProps {
  car: CarType;
  locale?: "en" | "fr";
}

export function CarCard({ car }: CarCardProps) {
  const { t } = useLocale();

  return (
    <Link href={`/cars/${car.id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-lg hover:shadow-slate-200/50 active:scale-[0.98]">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {car.imageUrl ? (
          <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300"><Car className="h-12 w-12" /></div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 backdrop-blur-sm">
          {t(`category.${car.category}`)}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{car.brand} {car.model}</h3>
        <p className="mt-0.5 text-sm text-slate-500">{car.year}</p>
        <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1"><Users className="h-4 w-4" />{car.seats}</span>
          <span className="flex items-center gap-1"><Settings className="h-4 w-4" />{t(`transmission.${car.transmission}`)}</span>
          <span className="flex items-center gap-1"><Fuel className="h-4 w-4" />{t(`fuel.${car.fuelType}`)}</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="text-lg font-bold text-blue-600 sm:text-xl">{formatCurrency(car.pricePerDay)}</span>
            <span className="text-sm text-slate-400"> {t("cars.perDay")}</span>
          </div>
          <span className="rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            {t("cars.bookNow")}
          </span>
        </div>
      </div>
    </Link>
  );
}
