import type { Locale } from "./config";

const regionForLocale: Record<Locale, string> = {
  en: "en-US",
  de: "de-DE",
  fr: "fr-FR",
  it: "it-IT",
  es: "es-ES",
  da: "da-DK",
  sv: "sv-SE",
  no: "nb-NO",
  fi: "fi-FI",
};

/** Locale-aware date formatting, e.g. "Sep 21, 2026" / "21. Sept. 2026". */
export function formatDate(iso: string, locale: Locale): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat(regionForLocale[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

/** Locale-aware "September 2026" style formatting (month + year). */
export function formatMonthYear(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(regionForLocale[locale], {
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Replace `{name}`-style placeholders in a message template. */
export function interpolate(
  template: string,
  vars: Record<string, string>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`);
}
