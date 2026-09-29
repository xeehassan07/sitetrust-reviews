import type { Metadata } from "next";
import Link from "next/link";
import { reviews, toComparisonRow, toReviewCardData } from "@/lib/reviews";
import { site } from "@/lib/site";
import { buildMetadata, jsonLdFaq } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import { formatMonthYear } from "@/lib/i18n/format";
import { localizeReviews } from "@/lib/i18n/reviews";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";
import ReviewCard from "@/components/ReviewCard";
import ComparisonTable from "@/components/ComparisonTable";
import Quiz from "@/components/Quiz";
import { ArrowRight, Check, Search, Shield, Star } from "@/components/icons";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const m = getMessages(locale);
  return buildMetadata({
    title: `${m.home.h1} | ${site.name}`,
    description: m.home.subtitle,
    path: "/",
    locale,
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const m = getMessages(locale);
  const all = localizeReviews(reviews, locale);
  // Slim, locale-independent platform data for the quiz (English `bestFor`
  // drives the deterministic match; name/rating/url are identical across locales).
  const quizData = reviews.map((r) => ({
    slug: r.slug,
    name: r.name,
    rating: r.rating,
    url: r.url,
    bestFor: r.bestFor,
  }));
  const latestReviews = [...all].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );
  // Matches site.stats.updated ("September 2026").
  const updatedLabel = formatMonthYear(new Date(2026, 8, 1), locale);

  return (
    <>
      <JsonLd data={jsonLdFaq(m.home.faq)} />

      {/* ============================= HERO ============================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-slate-50 to-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-brand-400/25 blur-3xl" />
          <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-400/15 blur-3xl" />
          <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-brand-300/25 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-12 lg:pt-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              {m.home.heroBadgePrefix} {updatedLabel} · {m.home.heroBadgeSuffix}
            </span>
            <h1 className="mt-5 max-w-2xl text-balance bg-gradient-to-r from-slate-900 via-slate-800 to-brand-700 bg-clip-text text-4xl font-extrabold leading-[1.08] tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              {m.home.h1}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              {m.home.subtitle}
            </p>

            {/* Social proof */}
            <div className="mt-6 flex items-center gap-2.5">
              <div
                className="flex items-center gap-0.5 text-gold-500"
                aria-hidden="true"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5" />
                ))}
              </div>
              <span className="text-sm font-medium text-slate-600">
                {m.home.heroTrust}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={localePath(locale, "/reviews")}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-red-700"
              >
                {m.home.browseAllReviews}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href={localePath(locale, "/about-us")}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
              >
                {m.home.howWeReview}
              </Link>
            </div>

            {/* Trust stats */}
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-brand-100 pt-6">
              {[
                {
                  value: String(reviews.length),
                  label: m.home.statPlatforms,
                  icon: Search,
                },
                {
                  value: "100%",
                  label: m.home.statIndependent,
                  icon: Shield,
                },
                {
                  value: "0",
                  label: m.home.statPaidRatings,
                  icon: Check,
                },
              ].map((s) => (
                <div key={s.label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-2xl font-bold text-slate-900">{s.value}</dd>
                    <dd className="mt-0.5 text-sm leading-5 text-slate-500">
                      {s.label}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Quiz */}
          <div className="lg:col-span-5">
            <Quiz data={quizData} quiz={m.quiz} locale={locale} />
          </div>
        </div>
      </section>

      {/* ====================== LATEST REVIEWS ====================== */}
      <section className="bg-slate-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={m.home.latestEyebrow}
            title={m.home.latestTitle}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestReviews.map((r) => (
              <ReviewCard
                key={r.slug}
                review={toReviewCardData(r)}
                locale={locale}
                common={m.common}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== COMPARISON TABLE ==================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={m.home.compareEyebrow}
          title={m.home.compareTitle}
          description={m.home.compareDescription}
        />
        <ComparisonTable
          reviews={all.map(toComparisonRow)}
          locale={locale}
          home={m.home}
          common={m.common}
        />
      </section>

      {/* =========================== FAQ =========================== */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={m.home.faqEyebrow}
          title={m.home.faqTitle}
          description={m.home.faqDescription}
        />
        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
          {m.home.faq.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-slate-900">
                {f.question}
                <span className="text-slate-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ========================== CTA ========================== */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-6 py-16 text-center sm:px-16">
          <div
            className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-600/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {m.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
            {m.home.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={localePath(locale, "/reviews")}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-red-700"
            >
              {m.home.ctaStart}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href={localePath(locale, "/about-us")}
              className="focus-ring inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              {m.home.ctaLearn}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
