"use client";

import { useState } from "react";
import Link from "next/link";
import type { Review } from "@/lib/reviews";
import { localePath, type Locale } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/format";
import type { Messages } from "@/lib/i18n/messages-en";
import RatingStars from "@/components/RatingStars";

const PAGE_SIZE = 10;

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

/**
 * Paginated comparison table for the "Best AI trading platforms" hub page.
 * Rows are pre-sorted by rating (high to low) before being passed in.
 */
export default function BestPlatformsTable({
  reviews,
  locale,
  hub,
}: {
  reviews: Review[];
  locale: Locale;
  hub: Messages["hub"];
}) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageRows = reviews.slice(startIndex, startIndex + PAGE_SIZE);

  const buttonBase =
    "focus-ring inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3.5 font-semibold">
                {hub.tablePlatform}
              </th>
              <th className="px-5 py-3.5 font-semibold">
                {hub.tableRating}
              </th>
              <th className="px-5 py-3.5 font-semibold">
                {hub.tableBestFor}
              </th>
              <th className="px-5 py-3.5 font-semibold">
                {hub.tableMinDeposit}
              </th>
              <th className="px-5 py-3.5 text-right font-semibold">
                {hub.tableAction}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pageRows.map((r) => (
              <tr key={r.slug} className="hover:bg-slate-50/60">
                <td className="px-5 py-4">
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring font-semibold text-slate-900 hover:text-brand-700"
                  >
                    {r.name}
                  </Link>
                </td>
                <td className="px-5 py-4">
                  {r.noRating ? (
                    <span className="font-semibold text-red-700">Not rated</span>
                  ) : (
                    <>
                      <span className="font-bold text-slate-900">
                        {r.rating.toFixed(1)}
                      </span>
                      <RatingStars rating={r.rating} className="h-3 w-3" />
                    </>
                  )}
                </td>
                <td className="px-5 py-4 text-slate-600">{r.bestFor[0]}</td>
                <td className="px-5 py-4 text-slate-600">
                  {r.minimumDeposit ?? "N/A"}
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {hub.review}
                    <span aria-hidden="true">→</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {interpolate(hub.tableShowing, {
              start: String(startIndex + 1),
              end: String(Math.min(startIndex + PAGE_SIZE, reviews.length)),
              total: String(reviews.length),
            })}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={buttonBase}
            >
              {hub.tablePrev}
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
              className={buttonBase}
            >
              {hub.tableNext}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
