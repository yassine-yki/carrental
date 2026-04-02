"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

const categoryKeys = ["all", "economy", "compact", "suv", "luxury", "van"];
const transmissionKeys = ["all", "manual", "automatic"];

export function CarFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const { t } = useLocale();

  const currentCategory = searchParams.get("category") ?? "all";
  const currentTransmission = searchParams.get("transmission") ?? "all";
  const hasFilters = currentCategory !== "all" || currentTransmission !== "all";
  const activeCount = (currentCategory !== "all" ? 1 : 0) + (currentTransmission !== "all" ? 1 : 0);

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") params.delete(key); else params.set(key, value);
    router.push(`/cars?${params.toString()}`);
  }

  function catLabel(key: string) {
    if (key === "all") return t("filters.all");
    return t(`category.${key}`);
  }
  function transLabel(key: string) {
    if (key === "all") return t("filters.allTransmission");
    return t(`transmission.${key}`);
  }

  return (
    <div>
      <button onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-slate-700 md:hidden">
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-400" />
          {t("filters.label")}
          {activeCount > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">{activeCount}</span>}
        </span>
        <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform", open && "rotate-180")} />
      </button>
      <div className={cn("space-y-4 overflow-hidden transition-all duration-200",
        open ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0 md:max-h-96 md:opacity-100 md:mt-0")}>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">{t("filters.category")}</p>
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
            {categoryKeys.map((key) => (
              <button key={key} onClick={() => setFilter("category", key)}
                className={cn("shrink-0 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all",
                  currentCategory === key ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50")}>
                {catLabel(key)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">{t("filters.transmission")}</p>
          <div className="flex gap-2">
            {transmissionKeys.map((key) => (
              <button key={key} onClick={() => setFilter("transmission", key)}
                className={cn("shrink-0 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all",
                  currentTransmission === key ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50")}>
                {transLabel(key)}
              </button>
            ))}
          </div>
        </div>
        {hasFilters && (
          <button onClick={() => router.push("/cars")}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-700">
            <X className="h-3.5 w-3.5" /> {t("filters.clear")}
          </button>
        )}
      </div>
    </div>
  );
}
