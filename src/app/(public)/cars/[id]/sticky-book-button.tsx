"use client";

import { formatCurrency } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

export function MobileStickyBookButton({ price }: { price: number }) {
  const { t } = useLocale();

  function scrollToForm() {
    const el = document.getElementById("booking-form-mobile");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const firstInput = el.querySelector("input");
        if (firstInput) firstInput.focus();
      }, 500);
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-3 lg:hidden">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-bold text-slate-900">
            {formatCurrency(price)}
            <span className="text-sm font-normal text-slate-400"> {t("cars.perDay")}</span>
          </p>
          <p className="text-xs text-slate-500">{t("sticky.minDays")}</p>
        </div>
        <button onClick={scrollToForm}
          className="rounded-2xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-blue-700 active:scale-[0.97]">
          {t("sticky.book")}
        </button>
      </div>
    </div>
  );
}
