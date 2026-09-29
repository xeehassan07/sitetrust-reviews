import type { Metadata } from "next";
import Link from "next/link";
import { reviews, toReviewCardData } from "@/lib/reviews";
import { buildMetadata, jsonLdFaq } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import { localizeReviews } from "@/lib/i18n/reviews";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import RatingStars from "@/components/RatingStars";
import ReviewCard from "@/components/ReviewCard";
import Quiz from "@/components/Quiz";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const m = getMessages(locale);
  return buildMetadata({
    title: m.hub.h1,
    description: `${m.hub.subtitleA} ${reviews.length} ${m.hub.subtitleB}`,
    path: "/best-ai-trading-platforms",
    locale,
  });
}

export default async function BestPlatformsPage() {
  const locale = await getLocale();
  const m = getMessages(locale);
  const all = localizeReviews(reviews, locale);
  const byRating = [...all].sort((a, b) => b.rating - a.rating);
  const topThree = byRating.slice(0, 3);
  // Slim, locale-independent platform data for the quiz.
  const quizData = reviews.map((r) => ({
    slug: r.slug,
    name: r.name,
    rating: r.rating,
    url: r.url,
    bestFor: r.bestFor,
  }));

  return (
    <>
      <JsonLd data={jsonLdFaq(m.hub.faq)} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: m.common.home, path: localePath(locale, "/") },
            {
              name: m.nav.best,
              path: localePath(locale, "/best-ai-trading-platforms"),
            },
          ]}
        />

        {/* Header */}
        <header className="mt-8 max-w-3xl">
          <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            {m.hub.badge}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {m.hub.h1}
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {m.hub.subtitleA} {all.length} {m.hub.subtitleB}
          </p>
        </header>

        {/* Quiz */}
        <section className="mt-12">
          <Quiz data={quizData} quiz={m.quiz} locale={locale} />
        </section>

        {/* Top picks */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.hub.topPicks}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {topThree.map((r, i) => (
              <div
                key={r.slug}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
                    {m.hub.rank}{i + 1}
                  </span>
                  <RatingStars rating={r.rating} className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring rounded hover:text-brand-700"
                  >
                    {r.name}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {r.tagline}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-2xl font-bold text-slate-900">
                    {r.rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-slate-400">{m.hub.outOf}</span>
                </div>
                <div className="mt-auto pt-5">
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {m.common.readFullReview}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.hub.compareAllA} {all.length} {m.hub.compareAllB}
          </h2>
          <p className="mt-2 text-slate-600">{m.hub.compareAllDesc}</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-3.5 font-semibold">
                      {m.hub.tablePlatform}
                    </th>
                    <th className="px-5 py-3.5 font-semibold">
                      {m.hub.tableRating}
                    </th>
                    <th className="px-5 py-3.5 font-semibold">
                      {m.hub.tableBestFor}
                    </th>
                    <th className="px-5 py-3.5 font-semibold">
                      {m.hub.tableMinDeposit}
                    </th>
                    <th className="px-5 py-3.5 text-right font-semibold">
                      {m.hub.tableAction}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {byRating.map((r) => (
                    <tr key={r.slug} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4">
                        <Link
                          href={localePath(locale, `/reviews/${r.slug}`)}
                          className="focus-ring font-semibold text-slate-900 hover:text-brand-700"
                        >
                          {r.name}
                        </Link>
                        <span className="block text-xs text-slate-400">
                          {r.category}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-bold text-slate-900">
                          {r.rating.toFixed(1)}
                        </span>
                        <RatingStars rating={r.rating} className="h-3 w-3" />
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {r.bestFor[0]}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {r.minimumDeposit ?? "N/A"}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={localePath(locale, `/reviews/${r.slug}`)}
                          className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 hover:text-brand-800"
                        >
                          {m.hub.review}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* How we picked */}
        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="surface p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {m.hub.howPickedTitle}
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-slate-600">
              {m.hub.howPickedBody}
            </p>
            <Link
              href={localePath(locale, "/about-us")}
              className="focus-ring mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              {m.hub.howPickedLink}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="surface p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {m.hub.reminderTitle}
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-slate-600">
              {m.hub.reminderBody}
            </p>
          </div>
        </section>

        {/* All reviews */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.hub.everyTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {all.map((r) => (
              <ReviewCard
                key={r.slug}
                review={toReviewCardData(r)}
                locale={locale}
                common={m.common}
              />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.hub.faqTitle}
          </h2>
          <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-6">
            {m.hub.faq.map((f) => (
              <details key={f.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-slate-900">
                  {f.question}
                  <span className="text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
