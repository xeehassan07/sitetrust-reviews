import { site } from "@/lib/site";
import { reviews } from "@/lib/reviews";
import { authors } from "@/lib/authors";
import { comparisonPairs } from "@/lib/comparisons";
import { locales, localePath, type Locale } from "@/lib/i18n/config";

type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

interface Entry {
  url: string;
  lastModified: Date;
  changeFrequency: ChangeFrequency;
  priority: number;
  alternates: Record<Locale, string>;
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

/** Hreflang alternates map for every locale of a path. */
function alternates(path: string): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, urlFor(l, path)])) as Record<
    Locale,
    string
  >;
}

/** Fan out a single path into one entry per locale, each with hreflang. */
function localizedEntries(
  path: string,
  opts: {
    lastModified: Date;
    changeFrequency: ChangeFrequency;
    priority: number;
  },
): Entry[] {
  return locales.map((locale) => ({
    url: urlFor(locale, path),
    lastModified: opts.lastModified,
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
    alternates: alternates(path),
  }));
}

type StaticPage = {
  path: string;
  lastModified: Date;
  changeFrequency: ChangeFrequency;
  priority: number;
};

const STATIC_PAGES: StaticPage[] = [
  { path: "/", lastModified: latestReviewUpdate, changeFrequency: "weekly", priority: 1 },
  { path: "/reviews", lastModified: latestReviewUpdate, changeFrequency: "weekly", priority: 0.9 },
  { path: "/best-ai-trading-platforms", lastModified: latestReviewUpdate, changeFrequency: "weekly", priority: 0.9 },
  { path: "/about-us", lastModified: STATIC_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact-us", lastModified: STATIC_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.4 },
  { path: "/affiliate-disclosure", lastModified: STATIC_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-of-service", lastModified: STATIC_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy-policy", lastModified: STATIC_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  { path: "/risk-disclaimer", lastModified: STATIC_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
];

function buildEntries(): Entry[] {
  const staticPages = STATIC_PAGES.flatMap((p) => localizedEntries(p.path, p));

  const authorPages = authors.flatMap((a) =>
    localizedEntries(`/author/${a.slug}`, {
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.5,
    }),
  );

  const reviewPages = reviews.flatMap((r) =>
    localizedEntries(`/reviews/${r.slug}`, {
      lastModified: new Date(r.updatedAt),
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  const comparePages = comparisonPairs().flatMap((p) =>
    localizedEntries(`/compare/${p.slug}`, {
      lastModified: new Date(
        Math.max(+new Date(p.a.updatedAt), +new Date(p.b.updatedAt)),
      ),
      changeFrequency: "monthly",
      priority: 0.6,
    }),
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

/** Serialize the entries to a sitemap XML document with an XSL stylesheet
 *  attached so browsers render a readable page instead of raw tags. */
function renderXml(entries: Entry[]): string {
  const lines: string[] = [];

  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  lines.push('<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>');
  lines.push(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  );

  for (const entry of entries) {
    const lastmod = entry.lastModified.toISOString().slice(0, 10);
    lines.push("  <url>");
    lines.push(`    <loc>${esc(entry.url)}</loc>`);
    lines.push(`    <lastmod>${lastmod}</lastmod>`);
    lines.push(`    <changefreq>${entry.changeFrequency}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    for (const [locale, href] of Object.entries(entry.alternates)) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${esc(href)}"/>`,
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
