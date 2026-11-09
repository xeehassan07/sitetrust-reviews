"use client";

import { useState } from "react";
import type { ReviewCardData } from "@/lib/reviews";
import ReviewCard from "@/components/ReviewCard";
import { interpolate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages-en";

const PAGE_SIZE = 12;

/** Compact page list: always first/last, plus a window around the current page. */
function pageItems(current: number, total: number): (number | "…")[] {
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

/** Paginated grid of review cards, mirroring the homepage table's pagination style. */
export default function PaginatedReviewGrid({
  reviews,
  locale,
  hub,
  common,
}: {
  reviews: ReviewCardData[];
  locale: Locale;
  hub: Messages["hub"];
  common: Messages["common"];
}) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageRows = reviews.slice(startIndex, startIndex + PAGE_SIZE);

  const buttonBase =
    "focus-ring inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pageRows.map((r) => (
          <ReviewCard
            key={r.slug}
            review={r}
            locale={locale}
            common={common}
          />
        ))}
      </div>

      {totalPages > 1 ? (
        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {interpolate(hub.tableShowing, {
              start: String(startIndex + 1),
              end: String(Math.min(startIndex + PAGE_SIZE, reviews.length)),
              total: String(reviews.length),
            })}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label={hub.tablePrev}
              className={buttonBase}
            >
              ‹
            </button>
            {pageItems(currentPage, totalPages).map((item, i) =>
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
                  className={
                    item === currentPage
                      ? "focus-ring inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-brand-600 px-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
                      : buttonBase
                  }
                >
                  {item}
                </button>
              ),
            )}
            <button
              type="button"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label={hub.tableNext}
              className={buttonBase}
            >
              ›
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
