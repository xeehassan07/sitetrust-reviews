import { type Locale } from "@/lib/i18n/config";

/**
 * Small inline SVG flag for a locale (no external requests). Wrapped in a
 * rounded container with a hairline border so the white areas of the French,
 * Italian and UK flags stay visible on light backgrounds.
 */
export default function Flag({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 overflow-hidden rounded-[3px] border border-black/10 ${className}`}
    >
      {renderFlag(locale)}
    </span>
  );
}

function renderFlag(locale: Locale) {
  switch (locale) {
    case "en":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0l30 20M30 0L0 20" stroke="#fff" strokeWidth="3" />
          <path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
          <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height={20 / 3} fill="#000" />
          <rect y={20 / 3} width="30" height={20 / 3} fill="#DD0000" />
          <rect y={(20 / 3) * 2} width="30" height={20 / 3} fill="#FFCE00" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="10" height="20" fill="#0055A4" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#EF4135" />
        </svg>
      );
    case "it":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#CE2B37" />
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height="20" fill="#F1BF00" />
          <rect width="30" height="5" fill="#AA151B" />
          <rect y="15" width="30" height="5" fill="#AA151B" />
        </svg>
      );
    case "da":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height="20" fill="#C8102E" />
          <rect x="10" width="4" height="20" fill="#fff" />
          <rect y="8" width="30" height="4" fill="#fff" />
        </svg>
      );
    case "sv":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height="20" fill="#006AA7" />
          <rect x="10" width="4" height="20" fill="#FECC02" />
          <rect y="8" width="30" height="4" fill="#FECC02" />
        </svg>
      );
    case "no":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height="20" fill="#BA0C2F" />
          <rect x="10" width="6" height="20" fill="#fff" />
          <rect y="7" width="30" height="6" fill="#fff" />
          <rect x="11" width="4" height="20" fill="#00205B" />
          <rect y="8" width="30" height="4" fill="#00205B" />
        </svg>
      );
    case "fi":
      return (
        <svg viewBox="0 0 30 20" className="h-full w-full">
          <rect width="30" height="20" fill="#fff" />
          <rect x="10" width="4" height="20" fill="#002F6C" />
          <rect y="8" width="30" height="4" fill="#002F6C" />
        </svg>
      );
  }
}
