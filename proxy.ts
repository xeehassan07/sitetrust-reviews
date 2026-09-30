import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isLocale, localeForCountry } from "@/lib/i18n/config";

/** Country code supplied by the host's geolocation headers, if any.
 *  `NextRequest` no longer exposes `geo`, so we read the standard headers:
 *  Vercel (`x-vercel-ip-country`), Cloudflare (`cf-ipcountry`) and some CDNs. */
function geoCountry(request: NextRequest): string | undefined {
  return (
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    request.headers.get("x-country-code") ??
    undefined
  );
}

/**
 * Resolve the preferred locale for a locale-less request (including "/").
 * Priority: manual `lang` cookie > IP/geo country > `Accept-Language`
 * header > default. Requests that already carry a valid locale prefix pass
 * straight through (see `proxy` below).
 */
function detectLocale(request: NextRequest): string {
  // 1. Manual choice (the header dropdown sets this cookie) always wins.
  const cookie = request.cookies.get("lang")?.value;
  if (cookie && isLocale(cookie)) return cookie;

  // 2. IP / geo location (absent on hosts without geolocation, incl. local dev).
  const geo = localeForCountry(geoCountry(request));
  if (geo) return geo;

  // 3. Browser language preference.
  const accept = request.headers.get("accept-language") ?? "";
  for (const raw of accept.split(",")) {
    const tag = raw.trim().split(";")[0].toLowerCase();
    if (isLocale(tag)) return tag;
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }

  // 4. Default.
  return defaultLocale;
}

/** Slugs renamed from the original site structure; map old -> new path. */
const LEGACY_REDIRECTS: Record<string, string> = {
  "/about": "/about-us",
  "/contact": "/contact-us",
  "/disclaimer": "/risk-disclaimer",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  const hasLocale = Boolean(first && isLocale(first));
  // Path without the locale prefix ("/" at the root).
  const rest = hasLocale
    ? `/${pathname.split("/").slice(2).join("/")}`
    : pathname;

  // Locale-prefixed request.
  if (hasLocale) {
    // The default locale has no URL prefix, so redirect `/en/...` to its
    // prefix-less canonical form (one URL per English page).
    if (first === defaultLocale) {
      const url = request.nextUrl.clone();
      url.pathname = rest;
      const response = NextResponse.redirect(url, 301);
      response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
      return response;
    }
    // Non-default locale: pass through, except permanent legacy renames.
    const mapped = LEGACY_REDIRECTS[rest];
    if (mapped) {
      const url = request.nextUrl.clone();
      url.pathname = `/${first}${mapped}`;
      return NextResponse.redirect(url, 301);
    }
    return NextResponse.next();
  }

  // Locale-less request: detect locale, apply any legacy rename.
  const locale = detectLocale(request);
  const target = LEGACY_REDIRECTS[rest] ?? rest;

  if (locale === defaultLocale) {
    // Default locale is served from the clean, prefix-less URL. Rewrite
    // internally to the `[lang]` route so the browser URL stays unchanged.
    const url = request.nextUrl.clone();
    url.pathname = target === "/" ? `/${defaultLocale}` : `/${defaultLocale}${target}`;
    return NextResponse.rewrite(url);
  }

  // Non-default locale: redirect to the locale-prefixed URL. This depends on
  // per-request cookie / geo / Accept-Language, so it must never be cached.
  const url = request.nextUrl.clone();
  url.pathname = target === "/" ? `/${locale}` : `/${locale}${target}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  // Match everything except Next internals and files with an extension
  // (favicon, images, sitemap.xml, robots.txt, etc.).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
