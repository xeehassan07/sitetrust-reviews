"use client";

import { useState } from "react";
import type { ReviewCardData } from "@/lib/reviews";
import ReviewCard from "@/components/ReviewCard";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages-en";

const PAGE_SIZE = 9;

/** Compact page list: always first/last, plus a window around the current
 *  page. Keeps the pagination short on mobile instead of listing every page. */
function paginationItems(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const items: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push("…");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < total - 1) items.push("…");
  items.push(total);
  return items;
}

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
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="focus-ring rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {labels.prevPage}
          </button>
          {paginationItems(currentPage, pageCount).map((item, i) =>
            item === "…" ? (
              <span key={`gap-${i}`} className="px-1 text-slate-400">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => setPage(item)}
                aria-current={item === currentPage ? "page" : undefined}
                className={`focus-ring inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-semibold transition-colors ${
                  item === currentPage
                    ? "bg-red-600 text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-700"
                }`}
              >
                {item}
              </button>
            ),
          )}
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
