"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ComparisonRow } from "@/lib/reviews";
import { localePath, type Locale } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/format";
import type { Messages } from "@/lib/i18n/messages-en";
import RatingStars from "@/components/RatingStars";
import CtaButton from "@/components/CtaButton";

type SortKey = "rating" | "name";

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
 * Sortable platform comparison table. Defaults to rating (high to low) and
 * flags the single highest-rated platform as "Best overall". Paginated when
 * more than one page of rows is present.
 */
export default function ComparisonTable({
  reviews,
  locale,
  home,
  common,
}: {
  reviews: ComparisonRow[];
  locale: Locale;
  home: Messages["home"];
  common: Messages["common"];
}) {
  const [sortKey, setSortKey] = useState<SortKey>("rating");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const best = useMemo(
    () =>
      reviews.reduce<ComparisonRow | null>(
        (acc, r) => (acc === null || r.rating > acc.rating ? r : acc),
        null,
      ),
    [reviews],
  );

  const sorted = useMemo(() => {
    const arr = [...reviews];
    arr.sort((a, b) => {
      const cmp =
        sortKey === "rating" ? a.rating - b.rating : a.name.localeCompare(b.name);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [reviews, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageRows = sorted.slice(startIndex, startIndex + PAGE_SIZE);

  const toggle = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "rating" ? "desc" : "asc");
    }
    setPage(1);
  };

  const arrow = (key: SortKey) =>
    sortKey !== key ? "" : sortDir === "asc" ? " ↑" : " ↓";

  const buttonBase =
    "focus-ring inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3.5 font-semibold">
                <button
                  type="button"
                  onClick={() => toggle("name")}
                  className="focus-ring inline-flex items-center gap-1 rounded uppercase tracking-wide hover:text-slate-900"
                >
                  {home.tablePlatform}
                  {arrow("name")}
                </button>
              </th>
              <th className="px-5 py-3.5 font-semibold">
                <button
                  type="button"
                  onClick={() => toggle("rating")}
                  className="focus-ring inline-flex items-center gap-1 rounded uppercase tracking-wide hover:text-slate-900"
                >
                  {home.tableRating}
                  {arrow("rating")}
                </button>
              </th>
              <th className="px-5 py-3.5 font-semibold">{home.tableBestFor}</th>
              <th className="px-5 py-3.5 font-semibold">{home.tablePricing}</th>
              <th className="px-5 py-3.5 text-right font-semibold">
                {home.tableAction}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pageRows.map((r) => (
              <tr key={r.slug} className="hover:bg-slate-50/60">
                <td className="px-5 py-4">
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring flex items-center gap-3 rounded"
                  >
                    <span className="flex items-center gap-2 font-semibold text-slate-900 hover:text-brand-700">
                      {r.name}
                      {best && r.slug === best.slug ? (
                        <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          {home.bestOverall}
                        </span>
                      ) : null}
                    </span>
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
                <td className="px-5 py-4 text-slate-600">{r.pricing}</td>
                <td className="px-5 py-4 text-right">
                  <CtaButton
                    href={r.url}
                    label={common.visit}
                    className="px-4 py-2 text-xs"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {interpolate(home.tableShowing, {
              start: String(startIndex + 1),
              end: String(Math.min(startIndex + PAGE_SIZE, sorted.length)),
              total: String(sorted.length),
            })}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={buttonBase}
            >
              {home.tablePrev}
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
              {home.tableNext}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
