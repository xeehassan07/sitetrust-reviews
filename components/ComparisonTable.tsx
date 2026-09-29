"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ComparisonRow } from "@/lib/reviews";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages-en";
import RatingStars from "@/components/RatingStars";
import CtaButton from "@/components/CtaButton";

type SortKey = "rating" | "name";

/**
 * Sortable platform comparison table. Defaults to rating (high to low) and
 * flags the single highest-rated platform as "Best overall".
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

  const toggle = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "rating" ? "desc" : "asc");
    }
  };

  const arrow = (key: SortKey) =>
    sortKey !== key ? "" : sortDir === "asc" ? " ↑" : " ↓";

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
            {sorted.map((r) => (
              <tr key={r.slug} className="hover:bg-slate-50/60">
                <td className="px-5 py-4">
                  <Link
                    href={localePath(locale, `/reviews/${r.slug}`)}
                    className="focus-ring flex items-center gap-3 rounded"
                  >
                    <span>
                      <span className="flex items-center gap-2 font-semibold text-slate-900 hover:text-brand-700">
                        {r.name}
                        {best && r.slug === best.slug ? (
                          <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                            {home.bestOverall}
                          </span>
                        ) : null}
                      </span>
                      <span className="block text-xs text-slate-400">
                        {r.category}
                      </span>
                    </span>
                  </Link>
                </td>
                <td className="px-5 py-4">
                  <span className="font-bold text-slate-900">
                    {r.rating.toFixed(1)}
                  </span>
                  <RatingStars rating={r.rating} className="h-3 w-3" />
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
    </div>
  );
}
