"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/cars", label: t("nav.cars") },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Car className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-slate-900">CarRental</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={cn("rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                pathname === link.href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-50">
            <Globe className="h-4 w-4" />
            {locale === "en" ? "FR" : "EN"}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 md:hidden">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
              className={cn("block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                pathname === link.href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"
              )}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
