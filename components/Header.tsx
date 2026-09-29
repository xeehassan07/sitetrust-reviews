"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localePath, type Locale } from "@/lib/i18n/config";
import { Menu, Close } from "@/components/icons";

export type HeaderNav = { href: string; label: string };

export default function Header({
  locale,
  nav,
  compareLabel,
  menuOpenLabel,
  menuCloseLabel,
  languageLabel,
}: {
  locale: Locale;
  nav: HeaderNav[];
  compareLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  languageLabel: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const home = localePath(locale, "/");
  const isActive = (href: string) => {
    const full = localePath(locale, href);
    return full === home ? pathname === full : pathname.startsWith(full);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo href={home} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={localePath(locale, link.href)}
              className={`focus-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-brand-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher label={languageLabel} />
          <Link
            href={localePath(locale, "/reviews")}
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            {compareLabel}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="focus-ring -mr-2 grid h-10 w-10 place-items-center rounded-lg text-slate-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? menuCloseLabel : menuOpenLabel}
        >
          {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={localePath(locale, link.href)}
                onClick={() => setOpen(false)}
                className={`focus-ring rounded-lg px-3 py-2.5 text-base font-medium ${
                  isActive(link.href)
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <LanguageSwitcher label={languageLabel} />
              <Link
                href={localePath(locale, "/reviews")}
                onClick={() => setOpen(false)}
                className="focus-ring flex-1 rounded-lg bg-red-600 px-3 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-red-700"
              >
                {compareLabel}
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
