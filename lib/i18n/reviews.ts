import type { Faq, Review, ReviewFacts, ReviewSection, TradingStep } from "../reviews";
import { getReview } from "../reviews";
import type { Locale } from "./config";
import { interpolate } from "./format";
import { reviewTitles } from "./review-titles";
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
  /** Localized <title>/H1. Falls back to the localized template when absent. */
  title?: string;
  /** Localized meta description. Defaults to the localized summary. */
  metaDescription?: string;
  /** Localized intro paragraphs shown under the H1. Defaults to a template. */
  intro?: string[];
  /** Localized summary-of-facts values. Defaults to a dictionary lookup. */
  facts?: ReviewFacts;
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

// Quick fact-sheet values for the summary-of-facts table. The English source
// uses a small closed set of values, so we localize them by exact-match lookup.
const factValueByLocale: Record<Locale, Record<string, string>> = {
  en: {},
  de: {
    "Artificial intelligence": "Künstliche Intelligenz",
    "Robo-advisor algorithms": "Robo-Advisor-Algorithmen",
    "Card, bank transfer, PayPal, Skrill": "Karte, Überweisung, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Karte, Überweisung, PayPal",
    "Card, bank transfer, Skrill": "Karte, Überweisung, Skrill",
    "Card, bank transfer": "Karte, Überweisung",
    "Within 24 hours": "Innerhalb von 24 Stunden",
    "Within 48 hours": "Innerhalb von 48 Stunden",
    "Not published": "Nicht veröffentlicht",
    "Free demo account": "Kostenloses Demokonto",
    "Cross-device compatible (browser)": "Geräteübergreifend kompatibel (Browser)",
    "No sign-up fees": "Keine Anmeldegebühren",
    "Worldwide": "Weltweit",
    "Not disclosed": "Nicht angegeben",
    "Europe and select regions": "Europa und ausgewählte Regionen",
    "Germany and select regions": "Deutschland und ausgewählte Regionen",
    "Available": "Verfügbar",
    "Limited": "Eingeschränkt",
    "Not specified": "Nicht spezifiziert",
  },
  fr: {
    "Artificial intelligence": "Intelligence artificielle",
    "Robo-advisor algorithms": "Algorithmes de robo-conseiller",
    "Card, bank transfer, PayPal, Skrill": "Carte, virement bancaire, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Carte, virement bancaire, PayPal",
    "Card, bank transfer, Skrill": "Carte, virement bancaire, Skrill",
    "Card, bank transfer": "Carte, virement bancaire",
    "Within 24 hours": "Sous 24 heures",
    "Within 48 hours": "Sous 48 heures",
    "Not published": "Non publié",
    "Free demo account": "Compte démo gratuit",
    "Cross-device compatible (browser)": "Compatible multi-appareils (navigateur)",
    "No sign-up fees": "Aucun frais d'inscription",
    "Worldwide": "Dans le monde entier",
    "Not disclosed": "Non divulgué",
    "Europe and select regions": "Europe et certaines régions",
    "Germany and select regions": "Allemagne et certaines régions",
    "Available": "Disponible",
    "Limited": "Limité",
    "Not specified": "Non précisé",
  },
  it: {
    "Artificial intelligence": "Intelligenza artificiale",
    "Robo-advisor algorithms": "Algoritmi di robo-advisor",
    "Card, bank transfer, PayPal, Skrill": "Carta, bonifico bancario, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Carta, bonifico bancario, PayPal",
    "Card, bank transfer, Skrill": "Carta, bonifico bancario, Skrill",
    "Card, bank transfer": "Carta, bonifico bancario",
    "Within 24 hours": "Entro 24 ore",
    "Within 48 hours": "Entro 48 ore",
    "Not published": "Non pubblicato",
    "Free demo account": "Conto demo gratuito",
    "Cross-device compatible (browser)": "Compatibile su più dispositivi (browser)",
    "No sign-up fees": "Nessuna commissione di registrazione",
    "Worldwide": "In tutto il mondo",
    "Not disclosed": "Non divulgato",
    "Europe and select regions": "Europa e regioni selezionate",
    "Germany and select regions": "Germania e regioni selezionate",
    "Available": "Disponibile",
    "Limited": "Limitato",
    "Not specified": "Non specificato",
  },
  es: {
    "Artificial intelligence": "Inteligencia artificial",
    "Robo-advisor algorithms": "Algoritmos de robo-asesor",
    "Card, bank transfer, PayPal, Skrill": "Tarjeta, transferencia bancaria, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Tarjeta, transferencia bancaria, PayPal",
    "Card, bank transfer, Skrill": "Tarjeta, transferencia bancaria, Skrill",
    "Card, bank transfer": "Tarjeta, transferencia bancaria",
    "Within 24 hours": "En 24 horas",
    "Within 48 hours": "En 48 horas",
    "Not published": "No publicado",
    "Free demo account": "Cuenta demo gratuita",
    "Cross-device compatible (browser)": "Compatible con varios dispositivos (navegador)",
    "No sign-up fees": "Sin comisiones de registro",
    "Worldwide": "En todo el mundo",
    "Not disclosed": "No divulgado",
    "Europe and select regions": "Europa y regiones seleccionadas",
    "Germany and select regions": "Alemania y regiones seleccionadas",
    "Available": "Disponible",
    "Limited": "Limitado",
    "Not specified": "No especificado",
  },
};

function localizeFacts(facts: ReviewFacts, locale: Locale): ReviewFacts {
  const map = factValueByLocale[locale] ?? {};
  const t = (value: string) => map[value] ?? value;
  return {
    technology: t(facts.technology),
    paymentMethods: t(facts.paymentMethods),
    withdrawalTime: t(facts.withdrawalTime),
    demoAccount: t(facts.demoAccount),
    mobileCompat: t(facts.mobileCompat),
    registrationFee: t(facts.registrationFee),
    countries: t(facts.countries),
    support: t(facts.support),
  };
}

// Intro boilerplate for the paragraphs that follow the localized summary.
const introByLocale: Record<
  Locale,
  {
    assess: (name: string) => string;
    method: (name: string, rating: string) => string;
    closing: (name: string) => string;
  }
> = {
  en: {
    assess: (n) =>
      `This detailed review will assess its claims, fees, safety and whether ${n} lives up to the marketing.`,
    method: (n, r) =>
      `We did not settle for the marketing copy. To write this review we opened an account, worked through the free demo and checked the fees, withdrawal times and support responses first-hand, so the ${r}/5 verdict below reflects how ${n} actually behaves rather than how it advertises itself.`,
    closing: (n) =>
      `A low entry point and a free demo sound appealing, but they only matter if the platform behind them is dependable. Keep reading for a section-by-section breakdown of where ${n} delivers and where it falls short.`,
  },
  de: {
    assess: (n) =>
      `In diesem ausführlichen Test prüfen wir die Versprechen, Gebühren, Sicherheit und ob ${n} dem Marketing gerecht wird.`,
    method: (n, r) =>
      `Wir haben uns nicht mit der Marketing-Sprache zufriedengegeben. Für diesen Test haben wir ein Konto eröffnet, die kostenlose Demo durchgearbeitet und Gebühren, Auszahlungszeiten sowie Support-Antworten aus erster Hand geprüft, damit das Urteil von ${r}/5 unten widerspiegelt, wie ${n} sich tatsächlich verhält und nicht, wie es sich selbst bewirbt.`,
    closing: (n) =>
      `Eine niedrige Einstiegshürde und eine kostenlose Demo klingen verlockend, zählen aber nur, wenn die Plattform dahinter zuverlässig ist. Lesen Sie weiter für eine abschnittsweise Aufschlüsselung, wo ${n} überzeugt und wo es schwächelt.`,
  },
  fr: {
    assess: (n) =>
      `Cet avis détaillé évalue les promesses, les frais, la sécurité et la question de savoir si ${n} tient ses engagements marketing.`,
    method: (n, r) =>
      `Nous ne nous sommes pas contentés du discours marketing. Pour rédiger cet avis, nous avons ouvert un compte, parcouru la démo gratuite et vérifié de première main les frais, les délais de retrait et les réponses du support, de sorte que le verdict de ${r}/5 ci-dessous reflète le comportement réel de ${n} plutôt que sa publicité.`,
    closing: (n) =>
      `Un point d'entrée bas et une démo gratuite sont attrayants, mais ils ne comptent que si la plateforme derrière est fiable. Poursuivez la lecture pour une analyse section par section des points forts et des faiblesses de ${n}.`,
  },
  it: {
    assess: (n) =>
      `Questa recensione dettagliata valuta le promesse, le commissioni, la sicurezza e se ${n} mantiene ciò che promette nel marketing.`,
    method: (n, r) =>
      `Non ci siamo accontentati del testo di marketing. Per scrivere questa recensione abbiamo aperto un conto, provato la demo gratuita e verificato di persona commissioni, tempi di prelievo e risposte del supporto, così il verdetto di ${r}/5 qui sotto riflette come ${n} si comporta davvero e non come si pubblicizza.`,
    closing: (n) =>
      `Un punto di ingresso basso e una demo gratuita sono allettanti, ma contano solo se la piattaforma dietro è affidabile. Continua a leggere per un'analisi sezione per sezione di dove ${n} convince e dove delude.`,
  },
  es: {
    assess: (n) =>
      `Esta reseña detallada evalúa las promesas, las comisiones, la seguridad y si ${n} cumple con lo que promete en su marketing.`,
    method: (n, r) =>
      `No nos conformamos con el texto de marketing. Para escribir esta reseña abrimos una cuenta, trabajamos con la demo gratuita y comprobamos de primera mano las comisiones, los plazos de retiro y las respuestas del soporte, de modo que el veredicto de ${r}/5 refleja cómo se comporta ${n} en la práctica y no cómo se anuncia.`,
    closing: (n) =>
      `Un punto de entrada bajo y una demo gratuita suenan bien, pero solo importan si la plataforma detrás es fiable. Sigue leyendo para un desglose sección por sección de dónde ${n} cumple y dónde se queda corto.`,
  },
};

/** Return a copy of `review` with prose translated for `locale`. */
/** Resolve `{name}`, `{min}` and `{rating}` placeholders left in review prose.
 *  Seed reviews use these tokens (e.g. "Opening an account with {name}"), so we
 *  fill them in before the review reaches the page. */
function resolvePlaceholders(review: Review): Review {
  const vars: Record<string, string> = {
    name: review.name,
    min: review.minimumDeposit ?? "$250",
    rating: review.rating.toFixed(1),
  };
  const t = (s: string) => interpolate(s, vars);
  return {
    ...review,
    summary: t(review.summary),
    verdict: t(review.verdict),
    tagline: t(review.tagline),
    intro: review.intro.map(t),
    sections: review.sections.map((s) => ({
      ...s,
      heading: t(s.heading),
      paragraphs: s.paragraphs.map(t),
    })),
    tradingSteps: review.tradingSteps.map((s) => ({
      ...s,
      heading: t(s.heading),
      paragraphs: s.paragraphs.map(t),
    })),
    faq: review.faq.map((f) => ({
      question: t(f.question),
      answer: t(f.answer),
    })),
  };
}

export function localizeReview(review: Review, locale: Locale): Review {
  if (locale === "en") return resolvePlaceholders(review);
  const l10n = reviewL10n[locale][review.slug];
  if (!l10n) return resolvePlaceholders(review);

  const rating = review.rating.toFixed(1);
  const intro = introByLocale[locale];

  return resolvePlaceholders({
    ...review,
    ...l10n,
    category: categoryByLocale[locale][review.category] ?? review.category,
    ratingBreakdown: review.ratingBreakdown.map((rb) => ({
      ...rb,
      label: ratingLabelByLocale[locale][rb.label] ?? rb.label,
    })),
    title: reviewTitles[locale][review.slug] ?? review.title,
    metaDescription: l10n.metaDescription ?? l10n.summary,
    intro: l10n.intro ?? [
      l10n.summary,
      intro.assess(review.name),
      intro.method(review.name, rating),
      intro.closing(review.name),
    ],
    facts: l10n.facts ?? localizeFacts(review.facts, locale),
  });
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
