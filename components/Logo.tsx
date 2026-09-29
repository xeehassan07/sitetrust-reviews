import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({
  className = "",
  tone = "dark",
  href = "/",
}: {
  className?: string;
  /** "dark" = dark text on light bg (default); "light" = white text on dark bg. */
  tone?: "dark" | "light";
  /** Home link — pass the locale-prefixed path (e.g. "/de"). */
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={`focus-ring group inline-flex items-center gap-2.5 rounded-md ${className}`}
      aria-label={`${site.name} home`}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm shadow-brand-600/30">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3.5l6.5 2.5v4.9c0 4-2.6 7-6.5 8.5-3.9-1.5-6.5-4.5-6.5-8.5V6L12 3.5z" />
          <path d="M9 12.2l2.1 2.1 3.9-4.4" />
        </svg>
      </span>
      <span
        className={`text-lg font-bold tracking-tight ${
          tone === "light" ? "text-white" : "text-slate-900"
        }`}
      >
        {site.name}
        <span className="text-red-600">.</span>
      </span>
    </Link>
  );
}
