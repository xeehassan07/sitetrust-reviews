import type { Metadata } from "next";
import { reviews, getAllCategories, toReviewCardData } from "@/lib/reviews";
import { buildMetadata, jsonLdReviewList } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import { localizeReviews } from "@/lib/i18n/reviews";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ReviewsExplorer from "@/components/ReviewsExplorer";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const locale = await getLocale();
  const m = getMessages(locale);
  const categories = getAllCategories();
  // Pagination pages (?page=2+) are thin/duplicate content: noindex them so only
  // the canonical first page is indexed.
  const { page } = await searchParams;
  const raw = Array.isArray(page) ? page[0] : page;
  const pageNumber = Number.parseInt(raw ?? "", 10);
  const noIndex = Number.isInteger(pageNumber) && pageNumber > 1;
  return buildMetadata({
    title: m.reviews.title,
    description: `${m.reviews.intro.a} ${reviews.length} ${m.reviews.intro.b} ${categories.length} ${m.reviews.intro.c}`,
    path: "/reviews",
    locale,
    noIndex,
  });
}

export default async function ReviewsPage() {
  const locale = await getLocale();
  const m = getMessages(locale);
  const all = localizeReviews(reviews, locale);
  const categories = getAllCategories();

  return (
    <>
      <JsonLd data={jsonLdReviewList(all, locale)} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: m.common.home, path: localePath(locale, "/") },
            { name: m.reviews.breadcrumb, path: localePath(locale, "/reviews") },
          ]}
        />

        <header className="mt-6 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {m.reviews.title}
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            {m.reviews.intro.a} {all.length} {m.reviews.intro.b}{" "}
            {categories.length} {m.reviews.intro.c}
          </p>
        </header>

        <div className="mt-10">
          <ReviewsExplorer
            reviews={all.map(toReviewCardData)}
            locale={locale}
            labels={m.reviews}
            common={m.common}
          />
        </div>
      </div>
    </>
  );
}
