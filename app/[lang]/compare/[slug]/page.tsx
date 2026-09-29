import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { comparisonPairs } from "@/lib/comparisons";
import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/format";
import { getLocalizedReview } from "@/lib/i18n/reviews";
import Breadcrumbs from "@/components/Breadcrumbs";
import RatingStars from "@/components/RatingStars";
import CtaButton from "@/components/CtaButton";
import { Check, X } from "@/components/icons";

export function generateStaticParams() {
  return comparisonPairs().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pair = comparisonPairs().find((p) => p.slug === slug);
  if (!pair) return {};
  const locale = await getLocale();
  const m = getMessages(locale);
  return buildMetadata({
    title: interpolate(m.compare.title, { a: pair.a.name, b: pair.b.name }),
    description: interpolate(m.compare.metaDescription, {
      a: pair.a.name,
      b: pair.b.name,
    }),
    path: `/compare/${slug}`,
    locale,
  });
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pair = comparisonPairs().find((p) => p.slug === slug);
  if (!pair) notFound();

  const locale = await getLocale();
  const m = getMessages(locale);
  const a = getLocalizedReview(pair.a.slug, locale);
  const b = getLocalizedReview(pair.b.slug, locale);
  if (!a || !b) notFound();

  const winner = a.rating === b.rating ? null : a.rating > b.rating ? a : b;
  const loser = winner === a ? b : a;

  const cards = [a, b];

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: m.common.home, path: localePath(locale, "/") },
            {
              name: interpolate(m.compare.title, { a: a.name, b: b.name }),
              path: localePath(locale, `/compare/${slug}`),
            },
          ]}
        />

        <header className="mt-8 max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {interpolate(m.compare.title, { a: a.name, b: b.name })}
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {m.compare.subtitle}
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {cards.map((r) => {
            const isWinner = winner !== null && r.slug === winner.slug;
            return (
              <div
                key={r.slug}
                className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${
                  isWinner
                    ? "border-brand-300 ring-2 ring-brand-100"
                    : "border-slate-200"
                }`}
              >
                {isWinner ? (
                  <span className="absolute -top-3 left-5 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                    {m.compare.ourPick}
                  </span>
                ) : null}

                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-bold text-slate-900">{r.name}</h2>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                    {r.badge}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span className="text-3xl font-bold text-slate-900">
                    {r.rating.toFixed(1)}
                  </span>
                  <RatingStars rating={r.rating} className="h-4 w-4" />
                  <span className="text-sm text-slate-400">/ 5</span>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {r.summary}
                </p>

                <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{m.compare.minDeposit}</dt>
                    <dd className="font-semibold text-slate-900">
                      {r.minimumDeposit ?? "N/A"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{m.compare.pricing}</dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {r.pricing}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-slate-500">
                      {m.compare.bestFor}
                    </dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {r.bestFor.join(", ")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {m.common.pros}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {r.pros.slice(0, 3).map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-1.5 text-sm leading-6 text-slate-600"
                        >
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {m.common.cons}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {r.cons.slice(0, 3).map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-1.5 text-sm leading-6 text-slate-600"
                        >
                          <X className="mt-1 h-3.5 w-3.5 shrink-0 text-red-500" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2.5 pt-5">
                  <CtaButton href={r.url} label={m.common.visit} className="w-full" />
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {m.common.readFullReview}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            {m.compare.verdictTitle}
          </h2>
          <p className="mt-3 text-[16px] leading-8 text-slate-600">
            {winner
              ? interpolate(m.compare.verdict, {
                  winner: winner.name,
                  rating: winner.rating.toFixed(1),
                  other: loser.rating.toFixed(1),
                })
              : m.compare.tooClose}
          </p>
        </section>
      </div>
    </>
  );
}
