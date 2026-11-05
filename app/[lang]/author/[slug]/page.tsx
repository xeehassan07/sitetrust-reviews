import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { authors, getAuthor, isAuthorLocalized } from "@/lib/authors";
import { reviews, toReviewCardData } from "@/lib/reviews";
import { absoluteUrl, buildMetadata, jsonLdPerson } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { defaultLocale, localePath } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/format";
import { localizeReviews } from "@/lib/i18n/reviews";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReviewCard from "@/components/ReviewCard";

export function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) return {};

  const locale = await getLocale();
  const m = getMessages(locale);
  const meta = buildMetadata({
    title: `${author.name} | ${m.author.metaTitleSuffix}`,
    description: `${author.name} ${interpolate(m.author.metaDescription, {
      role: author.role,
    })}`,
    path: `/author/${author.slug}`,
    locale,
  });

  // Author bios are English-only, so the non-English URLs would serve the
  // same English content. Canonicalise to the English page and noindex them.
  if (!isAuthorLocalized(locale)) {
    const english = absoluteUrl(localePath(defaultLocale, `/author/${author.slug}`));
    return {
      ...meta,
      alternates: {
        canonical: english,
        languages: { "x-default": english, en: english },
      },
      ...(locale !== defaultLocale ? { robots: { index: false, follow: true } } : {}),
    };
  }

  return meta;
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();

  const locale = await getLocale();
  const m = getMessages(locale);
  const authorReviews = localizeReviews(
    reviews.filter((r) => r.author === author.name),
    locale,
  );
  const initials = author.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <>
      <JsonLd data={jsonLdPerson(author, locale)} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: m.common.home, path: localePath(locale, "/") },
            {
              name: author.name,
              path: localePath(locale, `/author/${author.slug}`),
            },
          ]}
        />

        {/* Profile header */}
        <header className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-brand-600 text-3xl font-bold text-white">
            {initials}
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {author.name}
            </h1>
            <p className="mt-1 text-lg font-medium text-brand-700">
              {author.role}
            </p>
          </div>
        </header>

        {/* Bio */}
        <div className="mt-8 max-w-3xl space-y-4">
          {author.bio.map((p) => (
            <p key={p} className="text-[17px] leading-8 text-slate-600">
              {p}
            </p>
          ))}
        </div>

        {/* Expertise */}
        <div className="mt-8 flex flex-wrap gap-2">
          {author.expertise.map((e) => (
            <span
              key={e}
              className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700"
            >
              {e}
            </span>
          ))}
        </div>

        {/* Reviews */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.author.reviewsBy} {author.name}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {authorReviews.length}{" "}
            {authorReviews.length === 1
              ? m.author.publishedReviews
              : m.author.publishedReviewsPlural}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {authorReviews.map((r) => (
              <ReviewCard
                key={r.slug}
                review={toReviewCardData(r)}
                locale={locale}
                common={m.common}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
