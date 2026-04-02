"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Car, CalendarDays, ArrowLeft, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";
import { useState } from "react";

const ADMIN_PASSWORD = "admin123";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useLocale();
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const adminLinks = [
    { href: "/admin/dashboard", label: t("admin.dashboard"), icon: LayoutDashboard },
    { href: "/admin/cars", label: t("admin.cars"), icon: Car },
    { href: "/admin/bookings", label: t("admin.bookings"), icon: CalendarDays },
  ];

  if (!authenticated) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
              <Lock className="h-6 w-6 text-slate-500" />
            </div>
            <h1 className="text-lg font-semibold text-slate-900">{t("admin.login.title")}</h1>
            <p className="mt-1 text-sm text-slate-500">{t("admin.login.desc")}</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (password === ADMIN_PASSWORD) { setAuthenticated(true); setError(false); } else setError(true); }}>
            <input type="password" value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder={t("admin.login.password")}
              className={cn("w-full rounded-xl border px-4 py-3 text-base focus:ring-2 focus:ring-blue-500", error ? "border-red-300 bg-red-50" : "border-slate-300")}
              autoFocus />
            {error && <p className="mt-2 text-sm text-red-600">{t("admin.login.wrong")}</p>}
            <button type="submit" className="mt-3 w-full rounded-xl bg-blue-600 px-4 py-3 text-base font-semibold text-white hover:bg-blue-700">
              {t("admin.login.submit")}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-slate-50 p-4 md:block">
        <Link href="/" className="mb-6 flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600">
          <ArrowLeft className="h-3.5 w-3.5" /> {t("admin.back")}
        </Link>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">{t("admin.section")}</p>
        <nav className="space-y-1">
          {adminLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={cn("flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === link.href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-white hover:text-slate-900")}>
              <link.icon className="h-4 w-4" /> {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white md:hidden">
        <div className="flex">
          {adminLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={cn("flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium",
                pathname === link.href ? "text-blue-600" : "text-slate-400")}>
              <link.icon className="h-5 w-5" /> {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto pb-20 md:pb-0">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
