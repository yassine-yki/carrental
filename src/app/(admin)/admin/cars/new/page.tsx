"use client";

import { CarForm } from "@/components/car-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

export default function NewCarPage() {
  const { t } = useLocale();
  return (
    <div>
      <Link href="/admin/cars" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft className="h-4 w-4" /> {t("admin.carForm.back")}
      </Link>
      <h1 className="text-xl font-bold text-slate-900">{t("admin.carForm.addTitle")}</h1>
      <div className="mt-6 max-w-2xl"><CarForm /></div>
    </div>
  );
}
