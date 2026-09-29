import type { Faq, Review, ReviewSection, TradingStep } from "../reviews";
import { getReview } from "../reviews";
import type { Locale } from "./config";
import { deReviews } from "./reviews-de";
import { frReviews } from "./reviews-fr";
import { itReviews } from "./reviews-it";
import { esReviews } from "./reviews-es";
import { deReviewsBatch2 } from "./reviews-l10n-de";
import { frReviewsBatch2 } from "./reviews-l10n-fr";
import { itReviewsBatch2 } from "./reviews-l10n-it";
import { esReviewsBatch2 } from "./reviews-l10n-es";

// ----------------------------------------------------------------------------
// REVIEW CONTENT LOCALIZATION
// ----------------------------------------------------------------------------
// Brand names (e.g. "Kapiton Fluxar"), slugs, monograms, colours, ratings,
// prices, URLs, dates and the author name stay identical across locales.
// Only the prose fields below are translated. The English source of truth is
// `lib/reviews.ts`; each locale provides a partial object keyed by slug.

export type ReviewL10n = {
  tagline: string;
  badge: string;
  summary: string;
  verdict: string;
  pros: string[];
  cons: string[];
  bestFor: string[];
  pricing: string;
  sections: ReviewSection[];
  tradingSteps: TradingStep[];
  supportedAssets: string[];
  factCheck?: { verified: string[]; unverified: string[] };
  faq: Faq[];
};

const reviewL10n: Record<Locale, Record<string, ReviewL10n>> = {
  en: {},
  de: { ...deReviews, ...deReviewsBatch2 },
  fr: { ...frReviews, ...frReviewsBatch2 },
  it: { ...itReviews, ...itReviewsBatch2 },
  es: { ...esReviews, ...esReviewsBatch2 },
};

const categoryByLocale: Record<Locale, Record<string, string>> = {
  en: { "AI Trading Platform": "AI Trading Platform", "Robo-Advisor": "Robo-Advisor" },
  de: { "AI Trading Platform": "KI-Trading-Plattform", "Robo-Advisor": "Robo-Advisor" },
  fr: { "AI Trading Platform": "Plateforme de trading IA", "Robo-Advisor": "Robo-conseiller" },
  it: { "AI Trading Platform": "Piattaforma di trading AI", "Robo-Advisor": "Robo-advisor" },
  es: { "AI Trading Platform": "Plataforma de trading con IA", "Robo-Advisor": "Robo-asesor" },
};

const ratingLabelByLocale: Record<Locale, Record<string, string>> = {
  en: {
    Features: "Features",
    "Ease of Use": "Ease of Use",
    Pricing: "Pricing",
    Support: "Support",
    Reliability: "Reliability",
  },
  de: {
    Features: "Funktionen",
    "Ease of Use": "Bedienkomfort",
    Pricing: "Preis",
    Support: "Support",
    Reliability: "Zuverlässigkeit",
  },
  fr: {
    Features: "Fonctionnalités",
    "Ease of Use": "Facilité d'utilisation",
    Pricing: "Tarifs",
    Support: "Support",
    Reliability: "Fiabilité",
  },
  it: {
    Features: "Funzioni",
    "Ease of Use": "Facilità d'uso",
    Pricing: "Prezzo",
    Support: "Supporto",
    Reliability: "Affidabilità",
  },
  es: {
    Features: "Funciones",
    "Ease of Use": "Facilidad de uso",
    Pricing: "Precio",
    Support: "Soporte",
    Reliability: "Fiabilidad",
  },
};

/** Return a copy of `review` with prose translated for `locale`. */
export function localizeReview(review: Review, locale: Locale): Review {
  if (locale === "en") return review;
  const l10n = reviewL10n[locale][review.slug];
  if (!l10n) return review;
  return {
    ...review,
    ...l10n,
    category: categoryByLocale[locale][review.category] ?? review.category,
    ratingBreakdown: review.ratingBreakdown.map((rb) => ({
      ...rb,
      label: ratingLabelByLocale[locale][rb.label] ?? rb.label,
    })),
  };
}

/** Fetch a review already localized for `locale`. */
export function getLocalizedReview(slug: string, locale: Locale): Review | undefined {
  const review = getReview(slug);
  return review ? localizeReview(review, locale) : undefined;
}

/** Localize a whole list of reviews (identity for "en"). */
export function localizeReviews(list: Review[], locale: Locale): Review[] {
  if (locale === "en") return list;
  return list.map((r) => localizeReview(r, locale));
}
