import Link from "next/link";
import { ExternalLink } from "@/components/icons";

/**
 * Outbound "Visit Site" button. Affiliate links must be `sponsored nofollow`
 * for SEO compliance — kept consistent here.
 */
export default function CtaButton({
  href,
  label = "Visit Site",
  className = "",
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 ${className}`}
    >
      {label}
      <ExternalLink className="h-4 w-4" />
    </a>
  );
}

/** Internal "Read review" link. */
export function ReadReviewLink({
  href,
  className = "",
}: {
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`focus-ring inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 ${className}`}
    >
      Read full review
      <span aria-hidden="true">→</span>
    </Link>
  );
}
