import { Star } from "@/components/icons";

/**
 * Star rating with partial fill. `rating` is 0–5, rendered at full / half / quarter
 * granularity using a gradient width trick so the bars stay crisp.
 */
export default function RatingStars({
  rating,
  className = "h-5 w-5",
}: {
  rating: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));

  return (
    <span
      className="relative inline-flex"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      <span className="inline-flex text-slate-200">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className={className} />
        ))}
      </span>
      <span
        className="absolute inset-0 inline-flex overflow-hidden text-gold-500"
        style={{ width: `${pct}%` }}
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className={`${className} shrink-0`} />
        ))}
      </span>
    </span>
  );
}
