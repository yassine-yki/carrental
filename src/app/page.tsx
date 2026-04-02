"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CarCard } from "@/components/car-card";
import { Shield, Clock, Banknote, ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import type { Car } from "@/db/schema";

export default function HomePage() {
  const { t, locale } = useLocale();
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    fetch("/api/cars?limit=6")
      .then((r) => r.json())
      .then((data) => setCars(data.slice(0, 6)))
      .catch(console.error);
  }, []);

  const features = [
    { icon: Banknote, title: t("home.features.noCreditCard"), desc: t("home.features.noCreditCardDesc") },
    { icon: Shield, title: t("home.features.freeCancel"), desc: t("home.features.freeCancelDesc") },
    { icon: Clock, title: t("home.features.support"), desc: t("home.features.supportDesc") },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {t("home.hero.title")}
            </h1>
            <p className="mt-4 text-lg text-blue-100">{t("home.hero.subtitle")}</p>
            <div className="mt-8">
              <Link href="/cars"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl active:scale-[0.98]">
                {t("home.hero.cta")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-0 sm:grid-cols-3">
          {features.map((item, i) => (
            <div key={i} className="flex items-center gap-4 border-b border-slate-200 px-6 py-6 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured cars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{t("home.fleet.title")}</h2>
            <p className="mt-1 text-sm text-slate-500">{t("home.fleet.subtitle")}</p>
          </div>
          <Link href="/cars" className="hidden items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 sm:flex">
            {t("home.fleet.viewAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} locale={locale} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/cars" className="inline-flex items-center gap-1 text-sm font-medium text-blue-600">
            {t("home.fleet.viewAllMobile")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
