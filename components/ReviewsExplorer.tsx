"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReviewCardData } from "@/lib/reviews";
import ReviewCard from "@/components/ReviewCard";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages-en";

// Sentinel used internally for "all categories"; a real category name never
// collides with it because categories are localized ("AI Trading Platform",
// "Robo-Advisor", etc.).
const ALL = "All";
const PAGE_SIZE = 12;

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

export default function ReviewsExplorer({
  reviews,
  locale,
  labels,
  common,
}: {
  reviews: ReviewCardData[];
  locale: Locale;
  labels: Messages["reviews"];
  common: Messages["common"];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const [sort, setSort] = useState<"rating" | "name" | "newest">("newest");
  const [page, setPage] = useState(1);
  const firstRender = useRef(true);
  const urlSynced = useRef(false);

  // Seed search + page from the URL so ?q=term (site SearchAction) and ?page=N
  // deep links both work. Runs once on mount (client-only).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
    const p = Number.parseInt(params.get("page") ?? "", 10);
    if (Number.isInteger(p) && p > 1) setPage(p);
  }, []);

  // Reset to page 1 whenever a filter changes, but skip the initial render so
  // a ?page=N deep link isn't clobbered on mount.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setPage(1);
  }, [query, category, sort]);

  const categories = useMemo(
    () => [ALL, ...new Set(reviews.map((r) => r.category))],
    [reviews],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = reviews.filter((r) => {
      const matchesCategory = category === ALL || r.category === category;
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
    return [...list].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "name") return a.name.localeCompare(b.name);
      return +new Date(b.publishedAt) - +new Date(a.publishedAt);
    });
  }, [reviews, query, category, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Mirror the active page into the URL (?page=N) so it's shareable/bookmarkable
  // and crawlers that follow links see a distinct, noindexed URL.
  useEffect(() => {
    if (!urlSynced.current) {
      urlSynced.current = true;
      return;
    }
    const params = new URLSearchParams(window.location.search);
    if (currentPage > 1) params.set("page", String(currentPage));
    else params.delete("page");
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}`,
    );
  }, [currentPage]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">{labels.searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="focus-ring w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white"
          />
        </label>
        <div className="flex gap-3">
          <label className="relative">
            <span className="sr-only">{labels.filterLabel}</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="focus-ring rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-700"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === ALL ? labels.allCategories : c}
                </option>
              ))}
            </select>
          </label>
          <label className="relative">
            <span className="sr-only">{labels.sortLabel}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "rating" | "name")}
              className="focus-ring rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-700"
            >
              <option value="newest">{labels.sortNewest}</option>
              <option value="rating">{labels.sortRating}</option>
              <option value="name">{labels.sortName}</option>
            </select>
          </label>
        </div>
      </div>

      {/* Result count */}
      <p className="mt-4 text-sm text-slate-500" aria-live="polite">
        {labels.showingA} {filtered.length} {labels.showingB} {reviews.length}{" "}
        {labels.showingC}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((r) => (
              <ReviewCard
                key={r.slug}
                review={r}
                locale={locale}
                common={common}
              />
            ))}
          </div>

          {/* Scroll sentinel: reaching this triggers the lead-capture popup. */}
          <div aria-hidden="true" data-lead-trigger />
        </>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-lg font-semibold text-slate-900">
            {labels.noPlatforms}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            {labels.noPlatformsHint}
          </p>
        </div>
      )}

      {/* Pagination */}
      {pageCount > 1 && (
        <nav
          aria-label={labels.pagination}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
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
