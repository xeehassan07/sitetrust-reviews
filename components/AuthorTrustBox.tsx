import Link from "next/link";
import type { Author } from "@/lib/authors";
import { localePath, type Locale } from "@/lib/i18n/config";

/**
 * E-E-A-T "about the reviewer" box shown at the end of each review. It reuses
 * the author's bio and expertise (currently English-only, matching the author
 * page) and links through to the full profile.
 */
export default function AuthorTrustBox({
  author,
  locale,
  title,
  expertiseLabel,
  readMoreLabel,
}: {
  author: Author;
  locale: Locale;
  title: string;
  expertiseLabel: string;
  readMoreLabel: string;
}) {
  const initials = author.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <div className="mt-4 flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-600 text-lg font-bold text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-slate-900">
            <Link
              href={localePath(locale, `/author/${author.slug}`)}
              className="focus-ring rounded hover:text-brand-700"
            >
              {author.name}
            </Link>
          </h3>
          <p className="text-sm font-medium text-brand-700">{author.role}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {author.bio.map((p) => (
          <p key={p} className="text-[15px] leading-7 text-slate-600">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {expertiseLabel}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {author.expertise.map((e) => (
            <span
              key={e}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {e}
            </span>
          ))}
        </div>
      </div>

      <Link
        href={localePath(locale, `/author/${author.slug}`)}
        className="focus-ring mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
      >
        {readMoreLabel}
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
