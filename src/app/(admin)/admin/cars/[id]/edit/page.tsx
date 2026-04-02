"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { CarForm } from "@/components/car-form";
import { useLocale } from "@/lib/locale-context";
import type { Car } from "@/db/schema";

export default function EditCarPage() {
  const params = useParams();
  const { t } = useLocale();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/cars/${params.id}`).then((r) => r.json()).then(setCar).catch(console.error).finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-slate-400" /></div>;
  if (!car) return <p className="text-sm text-slate-500">{t("admin.carForm.notFound")}</p>;

  return (
    <div>
      <Link href="/admin/cars" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft className="h-4 w-4" /> {t("admin.carForm.back")}
      </Link>
      <h1 className="text-xl font-bold text-slate-900">{t("admin.carForm.editTitle")} — {car.brand} {car.model}</h1>
      <div className="mt-6 max-w-2xl"><CarForm car={car} /></div>
    </div>
  );
}
