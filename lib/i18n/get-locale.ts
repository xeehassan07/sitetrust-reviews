import { lang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "./config";

/**
 * Resolve the current locale from the `[lang]` root segment. Available in any
 * Server Component without prop drilling (see `next/root-params`).
 */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}
