import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getReview, reviews, toComparisonRow, toReviewCardData } from "@/lib/reviews";
import { getAuthorByName } from "@/lib/authors";
import { absoluteUrl, buildMetadata, jsonLdBreadcrumbs, jsonLdReview, jsonLdFaq } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { defaultLocale, localePath } from "@/lib/i18n/config";
import { formatDate, interpolate } from "@/lib/i18n/format";
import { getLocalizedReview, isReviewLocalized, localizeReviews } from "@/lib/i18n/reviews";
import { isLeadFormLocale } from "@/lib/i18n/lead-form";
import { assetDisplay } from "@/lib/assets";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import RatingStars from "@/components/RatingStars";
import ProsCons from "@/components/ProsCons";
import CtaButton from "@/components/CtaButton";
import ReviewCard from "@/components/ReviewCard";
import ComparisonTable from "@/components/ComparisonTable";
import FloatingCta from "@/components/FloatingCta";
import SectionHeading from "@/components/SectionHeading";
import FactCheck from "@/components/FactCheck";
import ReadingProgress from "@/components/ReadingProgress";
import ReviewLeadForm from "@/components/ReviewLeadForm";
import { Check, ChevronRight } from "@/components/icons";

export function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const review = getLocalizedReview(slug, locale);
  if (!review) return {};

  const m = getMessages(locale);
  const meta = buildMetadata({
    title: review.title ?? `${review.name} ${m.common.reviewTitleSuffix}`,
    description:
      review.metaDescription ??
      interpolate(m.review.metaDescription, {
        name: review.name,
        min: review.minimumDeposit ?? "$250",
        rating: review.rating.toFixed(1),
      }),
    path: `/reviews/${review.slug}`,
    locale,
    type: "article",
    publishedTime: review.publishedAt,
    modifiedTime: review.updatedAt,
    ogImage: `/reviews/${review.slug}/opengraph-image`,
  });

  // English-only reviews serve the same English source on every locale URL,
  // which would otherwise read as duplicate content with a false hreflang
  // map. Canonicalise to the English page and noindex the non-English URLs.
  if (!isReviewLocalized(review.slug, locale)) {
    const english = absoluteUrl(localePath(defaultLocale, `/reviews/${review.slug}`));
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

/** Reusable heading + paragraphs section with a consistent heading style. */
function TextSection({
  id,
  heading,
  paragraphs,
}: {
  id: string;
  heading: string;
  paragraphs: string[];
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {heading}
      </h2>
      <div className="mt-5 space-y-4">
        {paragraphs.map((p) => (
          <p key={p} className="text-[17px] leading-8 text-slate-600">
            {renderRich(p)}
          </p>
        ))}
      </div>
    </section>
  );
}

/** Render a paragraph string: **bold** spans become <strong> and
 *  [label](url) markdown links become clickable <a> tags. */
function renderRich(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
        >
          {link[1]}
        </a>
      );
    }
    return part.split("**").map((sub, j) =>
      j % 2 === 1 ? (
        <strong key={j} className="font-semibold text-slate-900">
          {sub}
        </strong>
      ) : (
        <span key={j}>{sub}</span>
      ),
    );
  });
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const m = getMessages(locale);

  const review = getLocalizedReview(slug, locale);
  if (!review) notFound();

  const others = localizeReviews(
    reviews.filter((r) => r.slug !== review.slug).slice(0, 3),
    locale,
  );
  const topAlternatives = localizeReviews(
    reviews
      .filter((r) => r.slug !== review.slug)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4),
    locale,
  );
  const comparisonRows = [review, ...topAlternatives];
  const author = getAuthorByName(review.author);
  const breadcrumbItems = [
    { name: m.common.home, path: localePath(locale, "/") },
    { name: m.reviews.breadcrumb, path: localePath(locale, "/reviews") },
    { name: review.name, path: localePath(locale, `/reviews/${review.slug}`) },
  ];

  return (
    <>
      <JsonLd
        data={[
          jsonLdReview(review, locale),
          jsonLdFaq(review.faq),
          jsonLdBreadcrumbs(breadcrumbItems),
        ]}
      />
      <ReadingProgress />

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-28 sm:px-6 lg:pb-12">
        <Breadcrumbs items={breadcrumbItems} />

        {/* ======================= HEADER ======================= */}
        <header className="mt-6 border-b border-slate-200 pb-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
              {review.category}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {review.title ?? `${review.name} ${m.common.reviewTitleSuffix}`}
            </h1>
            <div className="mt-3 space-y-4">
              {review.intro.map((p, i) => (
                <p key={i} className="text-[17px] leading-8 text-slate-600">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-6">
              <CtaButton
                href={review.url}
                label={interpolate(m.review.startTrading, {
                  name: review.name,
                })}
                className="px-6 py-3"
              />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-500">
            {!review.noRating && (
              <>
                <span className="flex items-center gap-1.5">
                  <RatingStars rating={review.rating} className="h-4 w-4" />
                  <span className="font-bold text-slate-900">
                    {review.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-400">/ 5</span>
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
              </>
            )}
            <span className="font-semibold text-brand-700">{review.badge}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>
              {m.common.by}{" "}
              {author ? (
                <Link
                  href={localePath(locale, `/author/${author.slug}`)}
                  className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-2 hover:text-brand-700"
                >
                  {review.author}
                </Link>
              ) : (
                review.author
              )}{" "}
              · {m.common.updated} {formatDate(review.updatedAt, locale)}
            </span>
          </div>
        </header>

        {/* Summary of facts */}
        <section className="mt-8 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {interpolate(m.review.factsTitle, { name: review.name })}
          </h2>
          <dl className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {[
              { label: m.review.factsName, value: review.name },
              { label: m.review.factsType, value: review.category },
              { label: m.review.factsTechnology, value: review.facts.technology },
              {
                label: m.review.factsMinInvestment,
                value: review.minimumDeposit ?? "$250",
              },
              {
                label: m.review.factsAssets,
                value: review.supportedAssets.join(", "),
              },
              { label: m.review.factsPayment, value: review.facts.paymentMethods },
              { label: m.review.factsWithdrawal, value: review.facts.withdrawalTime },
              { label: m.review.factsDemo, value: review.facts.demoAccount },
              { label: m.review.factsMobile, value: review.facts.mobileCompat },
              { label: m.review.factsRegistration, value: review.facts.registrationFee },
              { label: m.review.factsTransaction, value: review.pricing },
              { label: m.review.factsCountries, value: review.facts.countries },
              { label: m.review.factsSupport, value: review.facts.support },
            ].map((row) => (
              <div
                key={row.label}
                className="grid gap-1 border-t border-slate-100 px-5 py-3.5 first:border-t-0 sm:grid-cols-[13rem_1fr] sm:gap-6"
              >
                <dt className="text-sm font-semibold text-slate-900">
                  {row.label}
                </dt>
                <dd className="text-sm leading-6 text-slate-600">{row.value}</dd>
              </div>
            ))}
            {!review.noRating && (
              <div className="grid gap-1 border-t border-slate-100 bg-slate-50 px-5 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-sm font-semibold text-slate-900">
                  {m.review.ourRating}
                </dt>
                <dd className="flex items-center gap-2 text-sm text-slate-600">
                  <RatingStars rating={review.rating} className="h-4 w-4" />
                  <span className="font-bold text-slate-900">
                    {review.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-400">/ 5</span>
                </dd>
              </div>
            )}
          </dl>
        </section>

        {/* CTA right after the summary of facts */}
        <div className="mt-6">
          <CtaButton
            href={review.url}
            label={interpolate(m.review.openFreeAccount, { name: review.name })}
            className="px-7 py-3.5 text-base"
          />
        </div>

        {/* ====================== BODY ====================== */}
        <div className="mt-8">
          {/* ---------- Main content ---------- */}
          <article className="min-w-0 space-y-8">
            {/* Why trust this review */}
            <section
              aria-label={m.review.trustTitle}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {m.review.trustTitle}
              </p>
              <div className="mt-4 grid gap-6 sm:grid-cols-3">
                <div className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {m.review.trustIndependent}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {m.review.trustIndependentBody}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {m.review.trustFactChecked}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {m.review.trustFactCheckedBody}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {m.review.trustUpdated}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {m.review.trustUpdatedBody}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* What is it */}
            <TextSection
              id="what-is"
              heading={review.sections[0].heading}
              paragraphs={review.sections[0].paragraphs}
            />

            {/* Is it legit */}
            <TextSection
              id="legit"
              heading={review.sections[1].heading}
              paragraphs={review.sections[1].paragraphs}
            />

            {/* Official regulator warnings, when the platform is flagged */}
            {review.regulatorWarnings && review.regulatorWarnings.length > 0 && (
              <section id="regulator-warnings" className="scroll-mt-24">
                <div className="rounded-xl border border-red-200 bg-red-50/60 p-6">
                  <p className="text-sm font-bold text-red-700">
                    Official regulator warnings
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    This name appears on the following official regulator
                    warning lists:
                  </p>
                  <ul className="mt-3 space-y-2">
                    {review.regulatorWarnings.map((w) => (
                      <li key={w.regulator} className="text-sm">
                        <a
                          href={w.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
                        >
                          {w.regulator}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {review.factCheck && (
              <section id="fact-check" className="scroll-mt-24">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  {m.review.factCheckHeading}
                </h2>
                <div className="mt-5">
                  <FactCheck
                    verified={review.factCheck.verified}
                    unverified={review.factCheck.unverified}
                  />
                </div>
              </section>
            )}

            {/* How to start trading */}
            <section id="how-to-start" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {interpolate(m.review.howToStart, { name: review.name })}
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-slate-600">
                {m.review.howToStartIntro}
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-6">
                {review.tradingSteps.map((step, i) => (
                  <div
                    key={step.heading}
                    className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    {i < review.tradingSteps.length - 1 && (
                      <ChevronRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-300 sm:block" />
                    )}
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-600 text-lg font-bold text-white shadow-lg shadow-red-600/25">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">
                      {step.heading}
                    </h3>
                    {step.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="mt-2 text-[15px] leading-6 text-slate-600"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <CtaButton
                  href={review.url}
                  label={interpolate(m.review.startTrading, {
                    name: review.name,
                  })}
                  className="px-7 py-3.5 text-base"
                />
              </div>
            </section>

            {/* How the system works — the review's own section when present */}
            {review.sections[2] ? (
              <TextSection
                id="how-system-works"
                heading={review.sections[2].heading}
                paragraphs={review.sections[2].paragraphs}
              />
            ) : (
              <TextSection
                id="how-system-works"
                heading={interpolate(m.review.howSystemWorksTitle, {
                  name: review.name,
                })}
                paragraphs={m.review.howSystemWorksBody}
              />
            )}

            {/* Pros and cons */}
            <section id="pros-cons" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {interpolate(m.review.prosConsHeading, { name: review.name })}
              </h2>
              <div className="mt-5">
                <ProsCons pros={review.pros} cons={review.cons} />
              </div>
            </section>

            {/* Ratings and verdict */}
            <section id="ratings" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {review.sections[3].heading}
              </h2>

              {!review.noRating && (
                <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:items-center lg:gap-12">
                    {/* Overall score */}
                    <div className="flex flex-col items-center text-center">
                      <span className="text-6xl font-bold leading-none tracking-tight text-slate-900">
                        {review.rating.toFixed(1)}
                      </span>
                      <RatingStars
                        rating={review.rating}
                        className="mt-3 h-5 w-5"
                      />
                      <span className="mt-3 inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                        {review.rating >= 4.5
                          ? m.review.verdictExcellent
                          : review.rating >= 4.0
                            ? m.review.verdictVeryGood
                            : review.rating >= 3.0
                              ? m.review.verdictGood
                              : m.review.verdictMixed}
                      </span>
                      <span className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-400">
                        {m.review.editorialRating}
                      </span>
                    </div>

                    {/* Breakdown */}
                    <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      {review.ratingBreakdown.map((b) => (
                        <div key={b.label}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-medium text-slate-700">
                              {b.label}
                            </span>
                            <span className="text-sm font-bold text-slate-900">
                              {b.score.toFixed(1)}
                            </span>
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-brand-500"
                              style={{ width: `${(b.score / 5) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-4">
                {review.sections[3].paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[17px] leading-8 text-slate-600"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>

            {/* Lead capture. Live locales only (see lib/i18n/lead-form.ts), and
                only on reviews with localized content for this locale, so the
                English-only fallback pages never show a translated form. */}
            {isLeadFormLocale(locale) && isReviewLocalized(slug, locale) ? (
              <ReviewLeadForm slug={slug} locale={locale} />
            ) : null}

            {/* How it compares to top platforms */}
            <section id="compare" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {interpolate(m.review.compareHeading, { name: review.name })}
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-slate-600">
                {interpolate(m.review.compareSubtitle, { name: review.name })}
              </p>
              <ComparisonTable
                reviews={comparisonRows.map(toComparisonRow)}
                locale={locale}
                home={m.home}
                common={m.common}
              />
            </section>

            {/* Customer reviews and ratings */}
            <section id="customer-reviews" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {m.review.customerReviewsHeading}
              </h2>
              <div className="mt-5 space-y-4">
                {m.review.customerReviewsBody.map((p) => (
                  <p key={p} className="text-[17px] leading-8 text-slate-600">
                    {renderRich(interpolate(p, { name: review.name }))}
                  </p>
                ))}
              </div>
            </section>

            {/* Cost, minimum deposit and profit */}
            <section id="cost" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {review.sections[4].heading}
              </h2>
              <div className="mt-6 space-y-4">
                {review.sections[4].paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[17px] leading-8 text-slate-600"
                  >
                    {renderRich(interpolate(p, { name: review.name }))}
                  </p>
                ))}
              </div>
            </section>

            {/* Mid-content conversion CTA */}
            <section className="rounded-2xl bg-ink-900 px-6 py-10 text-center sm:px-10">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">
                {m.review.ctaMidEyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {interpolate(m.review.ctaMidTitle, { name: review.name })}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-300">
                {m.review.ctaMidSubtitle}
              </p>
              <div className="mt-6 flex flex-col items-center gap-2.5">
                <CtaButton
                  href={review.url}
                  label={interpolate(m.review.openFreeAccount, {
                    name: review.name,
                  })}
                  className="px-8 py-4 text-base"
                />
                <p className="text-xs text-slate-400">
                  {m.common.commissionNote}
                </p>
              </div>
            </section>

            {/* Before you start checklist */}
            <section id="checklist" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {interpolate(m.review.checklistHeading, { name: review.name })}
              </h2>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {m.review.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-700"
                  >
                    <span className="mt-0.5 text-brand-600" aria-hidden="true">
                      ✓
                    </span>
                    {interpolate(item, {
                      min: review.minimumDeposit ?? "$250",
                    })}
                  </li>
                ))}
              </ul>
            </section>

            {/* Supported assets */}
            <section id="assets" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {interpolate(m.review.assetsHeading, { name: review.name })}
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-slate-600">
                {interpolate(m.review.assetsIntro, { name: review.name })}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {review.supportedAssets.map((asset) => {
                  const { name, ticker } = assetDisplay(asset);
                  return (
                    <li
                      key={asset}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
                    >
                      {ticker ? (
                        <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-1 text-[10px] font-bold tracking-wide text-slate-600">
                          {ticker}
                        </span>
                      ) : (
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <span className="truncate text-sm font-semibold text-slate-800">
                        {name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Countries eligible */}
            <section id="countries" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {m.review.countriesHeading}
              </h2>
              <div className="mt-5 space-y-4">
                {m.review.countriesBody.map((p) => (
                  <p key={p} className="text-[17px] leading-8 text-slate-600">
                    {interpolate(p, { name: review.name })}
                  </p>
                ))}
              </div>
            </section>

            {/* Conclusion */}
            <TextSection
              id="conclusion"
              heading={review.sections[5].heading}
              paragraphs={review.sections[5].paragraphs}
            />

            {/* Extra content sections beyond the standard template */}
            {review.sections.slice(6).map((s, i) => (
              <TextSection
                key={s.heading}
                id={`extra-${i + 1}`}
                heading={s.heading}
                paragraphs={s.paragraphs}
              />
            ))}

            {/* Ready to try */}
            <div className="mt-10 flex flex-col items-center gap-3 text-center">
              <p className="text-lg font-bold text-slate-900">
                {interpolate(m.review.readyTitle, { name: review.name })}
              </p>
              <p className="text-sm text-slate-600">{m.review.readySubtitle}</p>
              <CtaButton
                href={review.url}
                label={interpolate(m.review.visitNow, { name: review.name })}
                className="w-full max-w-md px-8 py-4 text-base"
              />
            </div>

            {/* Common questions */}
            <section id="faq" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {m.review.faqHeading}
              </h2>
              <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {review.faq.map((f) => (
                  <details key={f.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <h3 className="text-base font-semibold text-slate-900">
                        {f.question}
                      </h3>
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
          </article>
        </div>

        {/* ==================== OTHER REVIEWS ==================== */}
        <section className="mt-16 border-t border-slate-200 pt-14">
          <SectionHeading
            align="left"
            eyebrow={m.review.moreEyebrow}
            title={m.review.moreTitle}
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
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

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <CtaButton
          href={review.url}
          label={interpolate(m.review.startTrading, {
            name: review.name,
          })}
          className="w-full px-6 py-3.5 text-base"
        />
      </div>
      {/* Desktop floating CTA */}
      <FloatingCta
        href={review.url}
        label={interpolate(m.review.visitNow, { name: review.name })}
      />
    </>
  );
}
