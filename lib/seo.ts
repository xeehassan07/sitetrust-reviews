import type { Metadata } from "next";
import { site } from "@/lib/site";
import type { Review } from "@/lib/reviews";
import { getAuthorByName, type Author } from "@/lib/authors";
import { locales, localePath, localeRegion, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

/** Build an absolute URL from a path (safe for canonical / og:url / sitemap). */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/** Build the `alternates` block: locale-prefixed canonical + hreflang map. */
function alternates(locale: Locale, path: string) {
  return {
    canonical: absoluteUrl(localePath(locale, path)),
    languages: {
      "x-default": absoluteUrl(localePath(defaultLocale, path)),
      ...Object.fromEntries(
        locales.map((l) => [l, absoluteUrl(localePath(l, path))]),
      ),
    },
  };
}

/** Shared OpenGraph / Twitter defaults merged into every page's metadata.
 *  `path` is the un-prefixed app path (e.g. "/reviews", "/reviews/slug").
 *  `ogImage` is the un-prefixed path to the route's OpenGraph image; it
 *  defaults to the site-wide `/opengraph-image` (always an absolute
 *  site-trust.com URL, never the request host). */
export function buildMetadata(input: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  ogImage?: string;
}): Metadata {
  const url = absoluteUrl(localePath(input.locale, input.path));
  const ogImageUrl = absoluteUrl(
    localePath(input.locale, input.ogImage ?? "/opengraph-image"),
  );

  return {
    title: input.title,
    description: input.description,
    alternates: alternates(input.locale, input.path),
    ...(input.noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      siteName: site.name,
      locale: localeRegion[input.locale],
      type: input.type ?? "website",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: input.title }],
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImageUrl],
    },
  };
}

// ---------------------------------------------------------------------------
// JSON-LD structured data builders
// ---------------------------------------------------------------------------

export function jsonLdOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    sameAs: Object.values(site.social),
  };
}

export function jsonLdWebsite(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl(localePath(locale, "/")),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl(localePath(locale, "/reviews"))}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function jsonLdBreadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Serialize a `YYYY-MM-DD` review date as a full ISO 8601 datetime. Google
 *  accepts date-only strings, but a complete timestamp removes any ambiguity
 *  in rich-results parsing. */
function toIsoDate(date: string): string {
  return new Date(date).toISOString();
}

export function jsonLdReview(review: Review, locale: Locale) {
  const author = getAuthorByName(review.author);
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    url: absoluteUrl(localePath(locale, `/reviews/${review.slug}`)),
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: review.name,
      description: review.summary,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      image: absoluteUrl(localePath(locale, `/reviews/${review.slug}/opengraph-image`)),
    },
    author: {
      "@type": "Person",
      name: review.author,
      ...(author ? { url: absoluteUrl(localePath(locale, `/author/${author.slug}`)) } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    ...(review.noRating
      ? {}
      : {
          reviewRating: {
            "@type": "Rating",
            ratingValue: review.rating,
            bestRating: 5,
            worstRating: 1,
          },
        }),
    reviewBody: review.verdict,
    datePublished: toIsoDate(review.publishedAt),
    dateModified: toIsoDate(review.updatedAt),
  };
}

export function jsonLdFaq(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** CollectionPage + ItemList for the /reviews listing (name + url only, to
 *  avoid duplicating the full Review entities that live on each detail page). */
export function jsonLdReviewList(items: Review[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: getMessages(locale).reviews.title,
    url: absoluteUrl(localePath(locale, "/reviews")),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.name,
        url: absoluteUrl(localePath(locale, `/reviews/${r.slug}`)),
      })),
    },
  };
}

/** Person schema for an author page (E-E-A-T signal). */
export function jsonLdPerson(author: Author, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    url: absoluteUrl(localePath(locale, `/author/${author.slug}`)),
    worksFor: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}
