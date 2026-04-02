"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Users, Fuel, Settings, Calendar, Car, Loader2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";
import { BookingForm } from "@/components/booking-form";
import { ImageGallery } from "@/components/image-gallery";
import { MobileStickyBookButton } from "./sticky-book-button";
import type { Car as CarType } from "@/db/schema";

export default function CarDetailPage() {
  const params = useParams();
  const { t } = useLocale();
  const [car, setCar] = useState<(CarType & { images?: { url: string }[] }) | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/cars/${params.id}`)
      .then((r) => r.json())
      .then(setCar)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <Car className="mx-auto h-12 w-12 text-slate-300" />
        <p className="mt-4 text-slate-500">Car not found</p>
      </div>
    );
  }

  const galleryUrls = car.images && car.images.length > 0
    ? car.images.map((img) => img.url)
    : car.imageUrl ? [car.imageUrl] : [];

  const specs = [
    { icon: Calendar, label: t("detail.year"), value: String(car.year) },
    { icon: Users, label: t("detail.seats"), value: String(car.seats) },
    { icon: Settings, label: t("detail.transmission"), value: t(`transmission.${car.transmission}`) },
    { icon: Fuel, label: t("detail.fuel"), value: t(`fuel.${car.fuelType}`) },
  ];

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-4 sm:py-8 sm:px-6">
        <Link href="/cars"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
          <ArrowLeft className="h-4 w-4" /> {t("detail.back")}
        </Link>

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Left column */}
          <div className="lg:col-span-3">
            <ImageGallery images={galleryUrls} alt={`${car.brand} ${car.model}`} />

            <div className="mt-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                    {t(`category.${car.category}`)}
                  </span>
                  <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                    {car.brand} {car.model}
                  </h1>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xl font-bold text-blue-600 sm:text-2xl">{formatCurrency(car.pricePerDay)}</p>
                  <p className="text-sm text-slate-400">{t("cars.perDay")}</p>
                </div>
              </div>

              {/* Specs — scroll on mobile */}
              <div className="mt-5 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:mx-0 sm:px-0">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex shrink-0 flex-col items-center rounded-xl border border-slate-200 px-5 py-3 sm:px-3">
                    <spec.icon className="h-5 w-5 text-slate-400" />
                    <p className="mt-1.5 text-xs text-slate-500">{spec.label}</p>
                    <p className="text-sm font-semibold text-slate-900 whitespace-nowrap">{spec.value}</p>
                  </div>
                ))}
              </div>

              {car.description && (
                <div className="mt-5">
                  <h2 className="text-sm font-semibold text-slate-900">{t("detail.description")}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{car.description}</p>
                </div>
              )}
            </div>

            {/* Mobile booking form */}
            <div className="mt-6 mb-24 lg:hidden">
              <div id="booking-form-mobile" className="rounded-2xl border border-slate-200 bg-white p-5">
                <BookingForm car={car} />
              </div>
            </div>
          </div>

          {/* Desktop booking form */}
          <div className="hidden lg:col-span-2 lg:block">
            <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <BookingForm car={car} />
            </div>
          </div>
        </div>
      </div>

      <MobileStickyBookButton price={car.pricePerDay} />
    </>
  );
}
