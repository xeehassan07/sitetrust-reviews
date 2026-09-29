import RatingStars from "@/components/RatingStars";

/** Large circular score badge used on cards and the single review page. */
export default function RatingBadge({
  rating,
  size = "md",
}: {
  rating: number;
  size?: "md" | "lg";
}) {
  const dims = size === "lg" ? "h-24 w-24" : "h-20 w-20";
  const text = size === "lg" ? "text-3xl" : "text-2xl";

  return (
    <div
      className={`relative grid ${dims} shrink-0 place-items-center rounded-full bg-brand-50 ring-1 ring-brand-100`}
      aria-label={`Score ${rating} out of 5`}
    >
      <div className="text-center">
        <span className={`block ${text} font-bold leading-none text-brand-700`}>
          {rating.toFixed(1)}
        </span>
        <span className="mt-1 block text-[11px] font-medium uppercase tracking-wide text-brand-600/70">
          / 5
        </span>
      </div>
    </div>
  );
}

export function RatingBadgeWithStars({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <RatingStars rating={rating} className="h-4 w-4" />
      <span className="text-sm font-semibold text-slate-900">
        {rating.toFixed(1)}
      </span>
      <span className="text-sm text-slate-400">/ 5</span>
    </div>
  );
}
