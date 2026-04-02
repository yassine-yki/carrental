"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CarCard } from "@/components/car-card";
import { CarFilters } from "@/components/car-filters";
import { Car, Loader2 } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import type { Car as CarType } from "@/db/schema";

function CarsContent() {
  const searchParams = useSearchParams();
  const { t } = useLocale();
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams(searchParams.toString());
    fetch(`/api/cars?${params.toString()}`)
      .then((r) => r.json())
      .then(setCars)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [searchParams]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{t("cars.title")}</h1>
        {!loading && (
          <p className="mt-1 text-sm text-slate-500">
            {cars.length} {t("cars.available")}
          </p>
        )}
      </div>

      <CarFilters />

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
        </div>
      ) : cars.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center text-center">
          <Car className="h-12 w-12 text-slate-300" />
          <p className="mt-4 text-lg font-medium text-slate-600">{t("cars.noResults")}</p>
          <p className="mt-1 text-sm text-slate-400">{t("cars.noResultsHint")}</p>
        </div>
      )}
    </div>
  );
}

export default function CarsPage() {
  return (
    <Suspense fallback={
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    }>
      <CarsContent />
    </Suspense>
  );
}
