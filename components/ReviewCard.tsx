import Link from "next/link";
import type { ReviewCardData } from "@/lib/reviews";
import { RatingBadgeWithStars } from "@/components/RatingBadge";
import { Check } from "@/components/icons";
import { localePath, type Locale } from "@/lib/i18n/config";
import { formatDate } from "@/lib/i18n/format";
import type { Messages } from "@/lib/i18n/messages-en";

export default function ReviewCard({
  review,
  locale,
  common,
}: {
  review: ReviewCardData;
  locale: Locale;
  common: Messages["common"];
}) {
  const href = localePath(locale, `/reviews/${review.slug}`);

  return (
    <article className="surface surface-hover flex h-full flex-col p-6">
      {review.noRating ? (
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 ring-1 ring-red-100">
          Warning
        </span>
      ) : (
        <RatingBadgeWithStars rating={review.rating} />
      )}

      <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
        <Link href={href} className="focus-ring rounded hover:text-brand-700">
          {review.title ?? `${review.name} ${common.reviewTitleSuffix}`}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
        {review.summary}
      </p>

      {/* At-a-glance meta */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {review.minimumDeposit ? (
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {common.from} {review.minimumDeposit}
          </span>
        ) : null}
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          {review.readMinutes} {common.minRead}
        </span>
        {review.factCheck ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100">
            <Check className="h-3 w-3" />
            {common.factChecked}
          </span>
        ) : null}
      </div>

      {/* Footer actions */}
      <div className="mt-auto pt-5">
        <Link
          href={href}
          className="focus-ring inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
        >
          {common.readFullReview}
        </Link>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-slate-700">
              {review.author}
            </span>
            <span className="text-xs text-slate-400">
              {common.updated} {formatDate(review.updatedAt, locale)}
            </span>
          </div>
          <span className="text-xs font-semibold text-brand-700">
            {review.badge}
          </span>
        </div>
      </div>
    </article>
  );
}
