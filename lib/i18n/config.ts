// ============================================================================
// LOCALE CONFIG — pure constants, safe to import from anywhere (incl. proxy).
// ============================================================================

export const locales = ["en", "de", "fr", "it", "es", "da", "sv", "no", "fi"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  es: "Español",
  da: "Dansk",
  sv: "Svenska",
  no: "Norsk",
  fi: "Suomi",
};

/** BCP-47 region tag used for `og:locale` / `<html lang>` where region matters. */
export const localeRegion: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  es: "es_ES",
  da: "da_DK",
  sv: "sv_SE",
  no: "nb_NO",
  fi: "fi_FI",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * ISO 3166-1 alpha-2 country code -> locale, for IP/geo language detection.
 * Countries not listed fall through to `Accept-Language` / the default.
 */
const countryToLocale: Record<string, Locale> = {
  // German
  AT: "de",
  CH: "de",
  DE: "de",
  LI: "de",
  // French
  BE: "fr",
  FR: "fr",
  LU: "fr",
  MC: "fr",
  // Italian
  IT: "it",
  SM: "it",
  VA: "it",
  // Spanish
  AR: "es",
  BO: "es",
  CL: "es",
  CO: "es",
  CR: "es",
  CU: "es",
  DO: "es",
  EC: "es",
  ES: "es",
  GQ: "es",
  GT: "es",
  HN: "es",
  MX: "es",
  NI: "es",
  PA: "es",
  PE: "es",
  PY: "es",
  SV: "es",
  UY: "es",
  VE: "es",
  // Danish
  DK: "da",
  // Swedish
  SE: "sv",
  // Norwegian
  NO: "no",
  // Finnish
  FI: "fi",
};

/** Resolve a country code (e.g. Vercel `request.geo.country`) to a locale,
 *  or `undefined` when there is no match. */
export function localeForCountry(country: string | undefined): Locale | undefined {
  if (!country) return undefined;
  return countryToLocale[country.toUpperCase()];
}

/** Prefix an app path with the locale, omitting the prefix for the default
 *  locale. "/" -> "/" for "en" but "/" -> "/de" for "de"; "/reviews" ->
 *  "/reviews" for "en" but "/de/reviews" for "de". */
export function localePath(locale: Locale, path: string): string {
  const base = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return base;
  return base === "/" ? `/${locale}` : `/${locale}${base}`;
}
