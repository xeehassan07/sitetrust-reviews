"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Flag from "@/components/Flag";
import { Check, ChevronDown } from "@/components/icons";
import {
  defaultLocale,
  isLocale,
  localeNames,
  locales,
  type Locale,
} from "@/lib/i18n/config";

/**
 * Language dropdown. Shows the current locale as flag + code and opens a menu
 * of the five languages (flag + code + native name). Switching persists a
 * `lang` cookie so the proxy can guess correctly on the next bare visit.
 */
export default function LanguageSwitcher({ label }: { label: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const segments = pathname.split("/").filter(Boolean);
  const current: Locale = isLocale(segments[0] ?? "")
    ? (segments[0] as Locale)
    : defaultLocale;
  const rest = isLocale(segments[0] ?? "") ? segments.slice(1) : segments;

  function change(next: Locale) {
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    const base = rest.length ? `/${rest.join("/")}` : "";
    // The default locale has no URL prefix, so an English switch lands on the
    // clean path ("/", "/reviews/…") instead of "/en/…".
    window.location.href = next === defaultLocale ? base || "/" : `/${next}${base}`;
  }

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={label}
        className="focus-ring flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-semibold text-slate-700 hover:border-slate-400"
      >
        <Flag locale={current} className="h-4 w-6" />
        <span className="uppercase">{current}</span>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label={label}
          className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10"
        >
          {locales.map((l) => (
            <li key={l} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={l === current}
                onClick={() => change(l)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                  l === current
                    ? "bg-brand-50 font-medium text-brand-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Flag locale={l} className="h-4 w-6" />
                <span className="w-6 shrink-0 font-semibold uppercase">{l}</span>
                <span className={`flex-1 ${l === current ? "" : "text-slate-500"}`}>
                  {localeNames[l]}
                </span>
                {l === current && <Check className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
