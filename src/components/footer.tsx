"use client";

import { useLocale } from "@/lib/locale-context";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} CarRental. {t("footer.rights")}
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-700">{t("footer.terms")}</a>
            <a href="#" className="hover:text-slate-700">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-slate-700">{t("footer.contact")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
