import { site } from "@/lib/site";
import { reviews } from "@/lib/reviews";
import { authors } from "@/lib/authors";
import { comparisonPairs } from "@/lib/comparisons";
import { locales, localePath, defaultLocale, type Locale } from "@/lib/i18n/config";

interface Alternate {
  hreflang: string;
  href: string;
}

interface Entry {
  loc: string;
  lastModified: Date;
  alternates: Alternate[];
}

// Fixed "last modified" for pages whose content changes rarely. Using
// `new Date()` here would tell crawlers the page changed on every crawl,
// which reads as manipulative rather than honest.
const STATIC_LAST_MODIFIED = new Date("2026-09-24");

// Home and the reviews index reflect the newest review, so track that date.
const latestReviewUpdate = reviews.reduce(
  (latest, r) =>
    new Date(r.updatedAt) > latest ? new Date(r.updatedAt) : latest,
  new Date("2026-09-01"),
);

/** Build a locale-prefixed absolute URL for an un-prefixed app path. */
function urlFor(locale: Locale, path: string): string {
  return `${site.url}${localePath(locale, path)}`;
}

/** Fan a path out into one sitemap `<url>` per locale, keeping the flat
 *  per-URL structure. Each entry carries the same full `<xhtml:link>` alternate
 *  set (every locale plus `x-default`) so crawlers can still map the language
 *  versions together. */
function localizedEntries(path: string, lastModified: Date): Entry[] {
  const alternates: Alternate[] = locales.map((locale) => ({
    hreflang: locale,
    href: urlFor(locale, path),
  }));
  alternates.push({ hreflang: "x-default", href: urlFor(defaultLocale, path) });

  return locales.map((locale) => ({
    loc: urlFor(locale, path),
    lastModified,
    alternates,
  }));
}

const STATIC_PAGES: { path: string; lastModified: Date }[] = [
  { path: "/", lastModified: latestReviewUpdate },
  { path: "/reviews", lastModified: latestReviewUpdate },
  { path: "/best-ai-trading-platforms", lastModified: latestReviewUpdate },
  { path: "/about-us", lastModified: STATIC_LAST_MODIFIED },
  { path: "/contact-us", lastModified: STATIC_LAST_MODIFIED },
  { path: "/affiliate-disclosure", lastModified: STATIC_LAST_MODIFIED },
  { path: "/terms-of-service", lastModified: STATIC_LAST_MODIFIED },
  { path: "/privacy-policy", lastModified: STATIC_LAST_MODIFIED },
  { path: "/risk-disclaimer", lastModified: STATIC_LAST_MODIFIED },
];

function buildEntries(): Entry[] {
  const staticPages = STATIC_PAGES.flatMap((p) =>
    localizedEntries(p.path, p.lastModified),
  );

  const authorPages = authors.flatMap((a) =>
    localizedEntries(`/author/${a.slug}`, STATIC_LAST_MODIFIED),
  );

  const reviewPages = reviews.flatMap((r) =>
    localizedEntries(`/reviews/${r.slug}`, new Date(r.updatedAt)),
  );

  const comparePages = comparisonPairs().flatMap((p) =>
    localizedEntries(
      `/compare/${p.slug}`,
      new Date(Math.max(+new Date(p.a.updatedAt), +new Date(p.b.updatedAt))),
    ),
  );

  return [...staticPages, ...authorPages, ...reviewPages, ...comparePages];
}

/** Escape a string for use inside XML text / attribute values. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Serialize entries to a flat sitemap: one `<url>` per locale URL, each with
 *  `<lastmod>` and `<xhtml:link rel="alternate">` for every locale plus
 *  `x-default`, matching Google's localized-sitemap format. */
function renderXml(entries: Entry[]): string {
  const lines: string[] = [];

  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  lines.push('<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>');
  lines.push(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  );

  for (const entry of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${esc(entry.loc)}</loc>`);
    lines.push(`    <lastmod>${entry.lastModified.toISOString()}</lastmod>`);
    for (const alt of entry.alternates) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${esc(alt.hreflang)}" href="${esc(alt.href)}"/>`,
      );
    }
    lines.push("  </url>");
  }

  lines.push("</urlset>");
  return lines.join("\n") + "\n";
}

export function GET() {
  const xml = renderXml(buildEntries());
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
