"use client";

import { useState } from "react";
import type { ReviewCardData } from "@/lib/reviews";
import ReviewCard from "@/components/ReviewCard";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages-en";

const PAGE_SIZE = 9;

/** Paginated grid of review cards. Used on the homepage "Latest reviews"
 *  section so all platforms are reachable without a 55-card wall. */
export default function ReviewGrid({
  reviews,
  locale,
  common,
  labels,
}: {
  reviews: ReviewCardData[];
  locale: Locale;
  common: Messages["common"];
  labels: Messages["reviews"];
}) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = reviews.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((r) => (
          <ReviewCard key={r.slug} review={r} locale={locale} common={common} />
        ))}
      </div>

      {/* Scroll sentinel: reaching this triggers the lead-capture popup. */}
      <div aria-hidden="true" data-lead-trigger />

      {pageCount > 1 && (
        <nav
          aria-label={labels.pagination}
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="focus-ring rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {labels.prevPage}
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              aria-current={n === currentPage ? "page" : undefined}
              className={`focus-ring grid h-9 w-9 place-items-center rounded-lg text-sm font-semibold transition-colors ${
                n === currentPage
                  ? "bg-red-600 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-700"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            disabled={currentPage === pageCount}
            className="focus-ring rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {labels.nextPage}
          </button>
        </nav>
      )}
    </div>
  );
}
