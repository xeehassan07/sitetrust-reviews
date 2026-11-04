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
import { deReviewsBatch3 } from "./reviews-l10n-batch3-de";
import { frReviewsBatch3 } from "./reviews-l10n-batch3-fr";
import { itReviewsBatch3 } from "./reviews-l10n-batch3-it";
import { esReviewsBatch3 } from "./reviews-l10n-batch3-es";
import { deReviewsBatch4 } from "./reviews-l10n-batch4-de";
import { frReviewsBatch4 } from "./reviews-l10n-batch4-fr";
import { itReviewsBatch4 } from "./reviews-l10n-batch4-it";
import { esReviewsBatch4 } from "./reviews-l10n-batch4-es";
import { deReviewsBatch5 } from "./reviews-l10n-batch5-de";
import { frReviewsBatch5 } from "./reviews-l10n-batch5-fr";
import { itReviewsBatch5 } from "./reviews-l10n-batch5-it";
import { esReviewsBatch5 } from "./reviews-l10n-batch5-es";
import { deReviewsBatch6 } from "./reviews-l10n-batch6-de";
import { frReviewsBatch6 } from "./reviews-l10n-batch6-fr";
import { itReviewsBatch6 } from "./reviews-l10n-batch6-it";
import { esReviewsBatch6 } from "./reviews-l10n-batch6-es";
import { deReviewsBatch7 } from "./reviews-l10n-batch7-de";
import { frReviewsBatch7 } from "./reviews-l10n-batch7-fr";
import { itReviewsBatch7 } from "./reviews-l10n-batch7-it";
import { esReviewsBatch7 } from "./reviews-l10n-batch7-es";
import { deReviewsBatch8 } from "./reviews-l10n-batch8-de";
import { frReviewsBatch8 } from "./reviews-l10n-batch8-fr";
import { itReviewsBatch8 } from "./reviews-l10n-batch8-it";
import { esReviewsBatch8 } from "./reviews-l10n-batch8-es";
import { deReviewsBatch9a } from "./reviews-l10n-batch9-de-a";
import { deReviewsBatch9b } from "./reviews-l10n-batch9-de-b";
import { frReviewsBatch9a } from "./reviews-l10n-batch9-fr-a";
import { frReviewsBatch9b } from "./reviews-l10n-batch9-fr-b";
import { itReviewsBatch9a } from "./reviews-l10n-batch9-it-a";
import { itReviewsBatch9b } from "./reviews-l10n-batch9-it-b";
import { esReviewsBatch9a } from "./reviews-l10n-batch9-es-a";
import { esReviewsBatch9b } from "./reviews-l10n-batch9-es-b";
import { deReviewsBatch10 } from "./reviews-l10n-batch10-de";
import { frReviewsBatch10 } from "./reviews-l10n-batch10-fr";
import { itReviewsBatch10 } from "./reviews-l10n-batch10-it";
import { esReviewsBatch10 } from "./reviews-l10n-batch10-es";
import { deReviewsBatch11 } from "./reviews-l10n-batch11-de";
import { frReviewsBatch11 } from "./reviews-l10n-batch11-fr";
import { itReviewsBatch11 } from "./reviews-l10n-batch11-it";
import { esReviewsBatch11 } from "./reviews-l10n-batch11-es";
import { deReviewsBatch12 } from "./reviews-l10n-batch12-de";
import { frReviewsBatch12 } from "./reviews-l10n-batch12-fr";
import { itReviewsBatch12 } from "./reviews-l10n-batch12-it";
import { esReviewsBatch12 } from "./reviews-l10n-batch12-es";
import { daReviews } from "./reviews-da";
import { daReviewsBatch2 } from "./reviews-l10n-da";
import { daReviewsBatch3 } from "./reviews-l10n-batch3-da";
import { daReviewsBatch4 } from "./reviews-l10n-batch4-da";
import { daReviewsBatch5 } from "./reviews-l10n-batch5-da";
import { daReviewsBatch6 } from "./reviews-l10n-batch6-da";
import { daReviewsBatch7 } from "./reviews-l10n-batch7-da";
import { daReviewsBatch8 } from "./reviews-l10n-batch8-da";
import { daReviewsBatch9a } from "./reviews-l10n-batch9-da-a";
import { daReviewsBatch9b } from "./reviews-l10n-batch9-da-b";
import { daReviewsBatch10 } from "./reviews-l10n-batch10-da";
import { daReviewsBatch11 } from "./reviews-l10n-batch11-da";
import { daReviewsBatch12 } from "./reviews-l10n-batch12-da";
import { svReviews } from "./reviews-sv";
import { svReviewsBatch2 } from "./reviews-l10n-sv";
import { svReviewsBatch3 } from "./reviews-l10n-batch3-sv";
import { svReviewsBatch4 } from "./reviews-l10n-batch4-sv";
import { svReviewsBatch5 } from "./reviews-l10n-batch5-sv";
import { svReviewsBatch6 } from "./reviews-l10n-batch6-sv";
import { svReviewsBatch7 } from "./reviews-l10n-batch7-sv";
import { svReviewsBatch8 } from "./reviews-l10n-batch8-sv";
import { svReviewsBatch9a } from "./reviews-l10n-batch9-sv-a";
import { svReviewsBatch9b } from "./reviews-l10n-batch9-sv-b";
import { svReviewsBatch10 } from "./reviews-l10n-batch10-sv";
import { svReviewsBatch11 } from "./reviews-l10n-batch11-sv";
import { svReviewsBatch12 } from "./reviews-l10n-batch12-sv";
import { noReviews } from "./reviews-no";
import { noReviewsBatch2 } from "./reviews-l10n-no";
import { noReviewsBatch3 } from "./reviews-l10n-batch3-no";
import { noReviewsBatch4 } from "./reviews-l10n-batch4-no";
import { noReviewsBatch5 } from "./reviews-l10n-batch5-no";
import { noReviewsBatch6 } from "./reviews-l10n-batch6-no";
import { noReviewsBatch7 } from "./reviews-l10n-batch7-no";
import { noReviewsBatch8 } from "./reviews-l10n-batch8-no";
import { noReviewsBatch9a } from "./reviews-l10n-batch9-no-a";
import { noReviewsBatch9b } from "./reviews-l10n-batch9-no-b";
import { noReviewsBatch10 } from "./reviews-l10n-batch10-no";
import { noReviewsBatch11 } from "./reviews-l10n-batch11-no";
import { noReviewsBatch12 } from "./reviews-l10n-batch12-no";
import { fiReviews } from "./reviews-fi";
import { fiReviewsBatch2 } from "./reviews-l10n-fi";
import { fiReviewsBatch3 } from "./reviews-l10n-batch3-fi";
import { fiReviewsBatch4 } from "./reviews-l10n-batch4-fi";
import { fiReviewsBatch5 } from "./reviews-l10n-batch5-fi";
import { fiReviewsBatch6 } from "./reviews-l10n-batch6-fi";
import { fiReviewsBatch7 } from "./reviews-l10n-batch7-fi";
import { fiReviewsBatch8 } from "./reviews-l10n-batch8-fi";
import { fiReviewsBatch9a } from "./reviews-l10n-batch9-fi-a";
import { fiReviewsBatch9b } from "./reviews-l10n-batch9-fi-b";
import { fiReviewsBatch10 } from "./reviews-l10n-batch10-fi";
import { fiReviewsBatch11 } from "./reviews-l10n-batch11-fi";
import { fiReviewsBatch12 } from "./reviews-l10n-batch12-fi";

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
  de: { ...deReviews, ...deReviewsBatch2, ...deReviewsBatch3, ...deReviewsBatch4, ...deReviewsBatch5, ...deReviewsBatch6, ...deReviewsBatch7, ...deReviewsBatch8, ...deReviewsBatch9a, ...deReviewsBatch9b, ...deReviewsBatch10, ...deReviewsBatch11, ...deReviewsBatch12 },
  fr: { ...frReviews, ...frReviewsBatch2, ...frReviewsBatch3, ...frReviewsBatch4, ...frReviewsBatch5, ...frReviewsBatch6, ...frReviewsBatch7, ...frReviewsBatch8, ...frReviewsBatch9a, ...frReviewsBatch9b, ...frReviewsBatch10, ...frReviewsBatch11, ...frReviewsBatch12 },
  it: { ...itReviews, ...itReviewsBatch2, ...itReviewsBatch3, ...itReviewsBatch4, ...itReviewsBatch5, ...itReviewsBatch6, ...itReviewsBatch7, ...itReviewsBatch8, ...itReviewsBatch9a, ...itReviewsBatch9b, ...itReviewsBatch10, ...itReviewsBatch11, ...itReviewsBatch12 },
  es: { ...esReviews, ...esReviewsBatch2, ...esReviewsBatch3, ...esReviewsBatch4, ...esReviewsBatch5, ...esReviewsBatch6, ...esReviewsBatch7, ...esReviewsBatch8, ...esReviewsBatch9a, ...esReviewsBatch9b, ...esReviewsBatch10, ...esReviewsBatch11, ...esReviewsBatch12 },
  da: { ...daReviews, ...daReviewsBatch2, ...daReviewsBatch3, ...daReviewsBatch4, ...daReviewsBatch5, ...daReviewsBatch6, ...daReviewsBatch7, ...daReviewsBatch8, ...daReviewsBatch9a, ...daReviewsBatch9b, ...daReviewsBatch10, ...daReviewsBatch11, ...daReviewsBatch12 },
  sv: { ...svReviews, ...svReviewsBatch2, ...svReviewsBatch3, ...svReviewsBatch4, ...svReviewsBatch5, ...svReviewsBatch6, ...svReviewsBatch7, ...svReviewsBatch8, ...svReviewsBatch9a, ...svReviewsBatch9b, ...svReviewsBatch10, ...svReviewsBatch11, ...svReviewsBatch12 },
  no: { ...noReviews, ...noReviewsBatch2, ...noReviewsBatch3, ...noReviewsBatch4, ...noReviewsBatch5, ...noReviewsBatch6, ...noReviewsBatch7, ...noReviewsBatch8, ...noReviewsBatch9a, ...noReviewsBatch9b, ...noReviewsBatch10, ...noReviewsBatch11, ...noReviewsBatch12 },
  fi: { ...fiReviews, ...fiReviewsBatch2, ...fiReviewsBatch3, ...fiReviewsBatch4, ...fiReviewsBatch5, ...fiReviewsBatch6, ...fiReviewsBatch7, ...fiReviewsBatch8, ...fiReviewsBatch9a, ...fiReviewsBatch9b, ...fiReviewsBatch10, ...fiReviewsBatch11, ...fiReviewsBatch12 },
};

const categoryByLocale: Record<Locale, Record<string, string>> = {
  en: { "AI Trading Platform": "AI Trading Platform", "Robo-Advisor": "Robo-Advisor" },
  de: { "AI Trading Platform": "KI-Trading-Plattform", "Robo-Advisor": "Robo-Advisor" },
  fr: { "AI Trading Platform": "Plateforme de trading IA", "Robo-Advisor": "Robo-conseiller" },
  it: { "AI Trading Platform": "Piattaforma di trading AI", "Robo-Advisor": "Robo-advisor" },
  es: { "AI Trading Platform": "Plataforma de trading con IA", "Robo-Advisor": "Robo-asesor" },
  da: { "AI Trading Platform": "AI-handelsplatform", "Robo-Advisor": "Robo-rådgiver" },
  sv: { "AI Trading Platform": "AI-handelsplattform", "Robo-Advisor": "Robo-rådgivare" },
  no: { "AI Trading Platform": "AI-handelsplattform", "Robo-Advisor": "Robo-rådgiver" },
  fi: { "AI Trading Platform": "AI-kaupankäyntialusta", "Robo-Advisor": "Robo-neuvoja" },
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
  da: {
    Features: "Funktioner",
    "Ease of Use": "Brugervenlighed",
    Pricing: "Pris",
    Support: "Support",
    Reliability: "Pålidelighed",
  },
  sv: {
    Features: "Funktioner",
    "Ease of Use": "Användarvänlighet",
    Pricing: "Pris",
    Support: "Support",
    Reliability: "Tillförlitlighet",
  },
  no: {
    Features: "Funksjoner",
    "Ease of Use": "Brukervennlighet",
    Pricing: "Pris",
    Support: "Støtte",
    Reliability: "Pålitelighet",
  },
  fi: {
    Features: "Ominaisuudet",
    "Ease of Use": "Helppokäyttöisyys",
    Pricing: "Hinta",
    Support: "Tuki",
    Reliability: "Luotettavuus",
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
    "Card, bank transfer, e-wallets": "Karte, Überweisung, E-Wallets",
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
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australien",
    "Australia and Japan": "Australien und Japan",
    "Australia and select regions": "Australien und ausgewählte Regionen",
    "Automated investing": "Automatisiertes Investieren",
    "Card, PayPal, Skrill": "Karte, PayPal, Skrill",
    "Card, PayPal, crypto": "Karte, PayPal, Krypto",
    "Email and live chat": "E-Mail und Live-Chat",
    "Handled by your own broker": "Über Ihren eigenen Broker",
    "Many regions globally": "Viele Regionen weltweit",
    "MetaTrader 5 Expert Advisor (automated robot)": "MetaTrader 5 Expert Advisor (automatisierter Roboter)",
    "No demo (backtest reports provided)": "Keine Demo (Backtest-Berichte verfügbar)",
    "Not offered": "Nicht angeboten",
    "One-time licence fee ($87)": "Einmalige Lizenzgebühr ($87)",
    "Runs on MT5 desktop and mobile": "Läuft auf MT5 Desktop und Mobilgeräten",
    "Two-week trial period": "Zweiwöchiger Testzeitraum",
    "UK and select EU regions": "Großbritannien und ausgewählte EU-Regionen",
    "Unrestricted (no lock-in)": "Uneingeschränkt (keine Bindung)",
    "Worldwide (via any MT5 broker)": "Weltweit (über jeden MT5-Broker)",
    "Worldwide except restricted regions": "Weltweit außer eingeschränkten Regionen",
    "Monthly subscription": "Monatliches Abonnement",
  },
  fr: {
    "Artificial intelligence": "Intelligence artificielle",
    "Robo-advisor algorithms": "Algorithmes de robo-conseiller",
    "Card, bank transfer, PayPal, Skrill": "Carte, virement bancaire, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Carte, virement bancaire, PayPal",
    "Card, bank transfer, Skrill": "Carte, virement bancaire, Skrill",
    "Card, bank transfer": "Carte, virement bancaire",
    "Card, bank transfer, e-wallets": "Carte, virement bancaire, portefeuilles électroniques",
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
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australie",
    "Australia and Japan": "Australie et Japon",
    "Australia and select regions": "Australie et certaines régions",
    "Automated investing": "Investissement automatisé",
    "Card, PayPal, Skrill": "Carte, PayPal, Skrill",
    "Card, PayPal, crypto": "Carte, PayPal, crypto",
    "Email and live chat": "E-mail et chat en direct",
    "Handled by your own broker": "Géré par votre propre courtier",
    "Many regions globally": "De nombreuses régions dans le monde",
    "MetaTrader 5 Expert Advisor (automated robot)": "Expert Advisor MetaTrader 5 (robot automatisé)",
    "No demo (backtest reports provided)": "Pas de démo (rapports de backtest fournis)",
    "Not offered": "Non proposé",
    "One-time licence fee ($87)": "Frais de licence unique ($87)",
    "Runs on MT5 desktop and mobile": "Fonctionne sur MT5 desktop et mobile",
    "Two-week trial period": "Période d'essai de deux semaines",
    "UK and select EU regions": "Royaume-Uni et certaines régions de l'UE",
    "Unrestricted (no lock-in)": "Sans restriction (sans engagement)",
    "Worldwide (via any MT5 broker)": "Dans le monde entier (via tout courtier MT5)",
    "Worldwide except restricted regions": "Dans le monde entier sauf régions restreintes",
    "Monthly subscription": "Abonnement mensuel",
  },
  it: {
    "Artificial intelligence": "Intelligenza artificiale",
    "Robo-advisor algorithms": "Algoritmi di robo-advisor",
    "Card, bank transfer, PayPal, Skrill": "Carta, bonifico bancario, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Carta, bonifico bancario, PayPal",
    "Card, bank transfer, Skrill": "Carta, bonifico bancario, Skrill",
    "Card, bank transfer": "Carta, bonifico bancario",
    "Card, bank transfer, e-wallets": "Carta, bonifico bancario, portafogli elettronici",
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
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australia",
    "Australia and Japan": "Australia e Giappone",
    "Australia and select regions": "Australia e regioni selezionate",
    "Automated investing": "Investimento automatizzato",
    "Card, PayPal, Skrill": "Carta, PayPal, Skrill",
    "Card, PayPal, crypto": "Carta, PayPal, crypto",
    "Email and live chat": "E-mail e chat dal vivo",
    "Handled by your own broker": "Gestito dal proprio broker",
    "Many regions globally": "Molte regioni a livello globale",
    "MetaTrader 5 Expert Advisor (automated robot)": "Expert Advisor MetaTrader 5 (robot automatico)",
    "No demo (backtest reports provided)": "Nessuna demo (report di backtest forniti)",
    "Not offered": "Non offerto",
    "One-time licence fee ($87)": "Costo di licenza una tantum ($87)",
    "Runs on MT5 desktop and mobile": "Funziona su MT5 desktop e mobile",
    "Two-week trial period": "Periodo di prova di due settimane",
    "UK and select EU regions": "Regno Unito e regioni UE selezionate",
    "Unrestricted (no lock-in)": "Senza restrizioni (nessun vincolo)",
    "Worldwide (via any MT5 broker)": "In tutto il mondo (tramite qualsiasi broker MT5)",
    "Worldwide except restricted regions": "In tutto il mondo tranne regioni soggette a restrizioni",
    "Monthly subscription": "Abbonamento mensile",
  },
  es: {
    "Artificial intelligence": "Inteligencia artificial",
    "Robo-advisor algorithms": "Algoritmos de robo-asesor",
    "Card, bank transfer, PayPal, Skrill": "Tarjeta, transferencia bancaria, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Tarjeta, transferencia bancaria, PayPal",
    "Card, bank transfer, Skrill": "Tarjeta, transferencia bancaria, Skrill",
    "Card, bank transfer": "Tarjeta, transferencia bancaria",
    "Card, bank transfer, e-wallets": "Tarjeta, transferencia bancaria, monederos electrónicos",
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
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australia",
    "Australia and Japan": "Australia y Japón",
    "Australia and select regions": "Australia y regiones seleccionadas",
    "Automated investing": "Inversión automatizada",
    "Card, PayPal, Skrill": "Tarjeta, PayPal, Skrill",
    "Card, PayPal, crypto": "Tarjeta, PayPal, cripto",
    "Email and live chat": "Correo y chat en vivo",
    "Handled by your own broker": "Gestionado por tu propio bróker",
    "Many regions globally": "Muchas regiones a nivel mundial",
    "MetaTrader 5 Expert Advisor (automated robot)": "Expert Advisor de MetaTrader 5 (robot automático)",
    "No demo (backtest reports provided)": "Sin demo (se proporcionan informes de backtest)",
    "Not offered": "No ofrecido",
    "One-time licence fee ($87)": "Tarifa de licencia única ($87)",
    "Runs on MT5 desktop and mobile": "Funciona en MT5 escritorio y móvil",
    "Two-week trial period": "Periodo de prueba de dos semanas",
    "UK and select EU regions": "Reino Unido y regiones seleccionadas de la UE",
    "Unrestricted (no lock-in)": "Sin restricciones (sin permanencia)",
    "Worldwide (via any MT5 broker)": "En todo el mundo (a través de cualquier bróker MT5)",
    "Worldwide except restricted regions": "En todo el mundo excepto regiones restringidas",
    "Monthly subscription": "Suscripción mensual",
  },
  da: {
    "Artificial intelligence": "Kunstig intelligens",
    "Robo-advisor algorithms": "Robo-rådgiver-algoritmer",
    "Card, bank transfer, PayPal, Skrill": "Kort, bankoverførsel, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Kort, bankoverførsel, PayPal",
    "Card, bank transfer, Skrill": "Kort, bankoverførsel, Skrill",
    "Card, bank transfer": "Kort, bankoverførsel",
    "Card, bank transfer, e-wallets": "Kort, bankoverførsel, e-wallets",
    "Within 24 hours": "Inden for 24 timer",
    "Within 48 hours": "Inden for 48 timer",
    "Not published": "Ikke offentliggjort",
    "Free demo account": "Gratis demokonto",
    "Cross-device compatible (browser)": "Kompatibel på tværs af enheder (browser)",
    "No sign-up fees": "Ingen tilmeldingsgebyrer",
    "Worldwide": "Globalt",
    "Not disclosed": "Ikke oplyst",
    "Europe and select regions": "Europa og udvalgte regioner",
    "Germany and select regions": "Tyskland og udvalgte regioner",
    "Available": "Tilgængelig",
    "Limited": "Begrænset",
    "Not specified": "Ikke specificeret",
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australien",
    "Australia and Japan": "Australien og Japan",
    "Australia and select regions": "Australien og udvalgte regioner",
    "Automated investing": "Automatiseret investering",
    "Card, PayPal, Skrill": "Kort, PayPal, Skrill",
    "Card, PayPal, crypto": "Kort, PayPal, krypto",
    "Email and live chat": "E-mail og livechat",
    "Handled by your own broker": "Håndteres af din egen mægler",
    "Many regions globally": "Mange regioner globalt",
    "MetaTrader 5 Expert Advisor (automated robot)": "MetaTrader 5 Expert Advisor (automatiseret robot)",
    "No demo (backtest reports provided)": "Ingen demo (backtest-rapporter leveres)",
    "Not offered": "Ikke tilbudt",
    "One-time licence fee ($87)": "Engangslicensgebyr ($87)",
    "Runs on MT5 desktop and mobile": "Kører på MT5 desktop og mobil",
    "Two-week trial period": "To ugers prøveperiode",
    "UK and select EU regions": "Storbritannien og udvalgte EU-regioner",
    "Unrestricted (no lock-in)": "Ubegrænset (ingen binding)",
    "Worldwide (via any MT5 broker)": "Globalt (via enhver MT5-mægler)",
    "Worldwide except restricted regions": "Globalt undtagen begrænsede regioner",
    "Monthly subscription": "Månedligt abonnement",
  },
  sv: {
    "Artificial intelligence": "Artificiell intelligens",
    "Robo-advisor algorithms": "Robo-rådgivare-algoritmer",
    "Card, bank transfer, PayPal, Skrill": "Kort, banköverföring, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Kort, banköverföring, PayPal",
    "Card, bank transfer, Skrill": "Kort, banköverföring, Skrill",
    "Card, bank transfer": "Kort, banköverföring",
    "Card, bank transfer, e-wallets": "Kort, banköverföring, e-plånböcker",
    "Within 24 hours": "Inom 24 timmar",
    "Within 48 hours": "Inom 48 timmar",
    "Not published": "Inte publicerat",
    "Free demo account": "Gratis demokonto",
    "Cross-device compatible (browser)": "Kompatibel på flera enheter (webbläsare)",
    "No sign-up fees": "Inga registreringsavgifter",
    "Worldwide": "Globalt",
    "Not disclosed": "Inte uppgivet",
    "Europe and select regions": "Europa och utvalda regioner",
    "Germany and select regions": "Tyskland och utvalda regioner",
    "Available": "Tillgänglig",
    "Limited": "Begränsad",
    "Not specified": "Inte specificerat",
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australien",
    "Australia and Japan": "Australien och Japan",
    "Australia and select regions": "Australien och utvalda regioner",
    "Automated investing": "Automatiserad investering",
    "Card, PayPal, Skrill": "Kort, PayPal, Skrill",
    "Card, PayPal, crypto": "Kort, PayPal, krypto",
    "Email and live chat": "E-post och livechatt",
    "Handled by your own broker": "Hanteras av din egen mäklare",
    "Many regions globally": "Många regioner globalt",
    "MetaTrader 5 Expert Advisor (automated robot)": "MetaTrader 5 Expert Advisor (automatiserad robot)",
    "No demo (backtest reports provided)": "Ingen demo (backtest-rapporter tillhandahålls)",
    "Not offered": "Erbjuds inte",
    "One-time licence fee ($87)": "Engångslicensavgift ($87)",
    "Runs on MT5 desktop and mobile": "Körs på MT5 desktop och mobil",
    "Two-week trial period": "Två veckors provperiod",
    "UK and select EU regions": "Storbritannien och utvalda EU-regioner",
    "Unrestricted (no lock-in)": "Obegränsad (ingen bindningstid)",
    "Worldwide (via any MT5 broker)": "Globalt (via valfri MT5-mäklare)",
    "Worldwide except restricted regions": "Globalt utom begränsade regioner",
    "Monthly subscription": "Månadsabonnemang",
  },
  no: {
    "Artificial intelligence": "Kunstig intelligens",
    "Robo-advisor algorithms": "Robo-rådgiver-algoritmer",
    "Card, bank transfer, PayPal, Skrill": "Kort, bankoverføring, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Kort, bankoverføring, PayPal",
    "Card, bank transfer, Skrill": "Kort, bankoverføring, Skrill",
    "Card, bank transfer": "Kort, bankoverføring",
    "Card, bank transfer, e-wallets": "Kort, bankoverføring, e-lommebøker",
    "Within 24 hours": "Innen 24 timer",
    "Within 48 hours": "Innen 48 timer",
    "Not published": "Ikke offentliggjort",
    "Free demo account": "Gratis demokonto",
    "Cross-device compatible (browser)": "Kompatibel på tvers av enheter (nettleser)",
    "No sign-up fees": "Ingen registreringsgebyrer",
    "Worldwide": "Globalt",
    "Not disclosed": "Ikke oppgitt",
    "Europe and select regions": "Europa og utvalgte regioner",
    "Germany and select regions": "Tyskland og utvalgte regioner",
    "Available": "Tilgjengelig",
    "Limited": "Begrenset",
    "Not specified": "Ikke spesifisert",
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australia",
    "Australia and Japan": "Australia og Japan",
    "Australia and select regions": "Australia og utvalgte regioner",
    "Automated investing": "Automatisert investering",
    "Card, PayPal, Skrill": "Kort, PayPal, Skrill",
    "Card, PayPal, crypto": "Kort, PayPal, krypto",
    "Email and live chat": "E-post og live chat",
    "Handled by your own broker": "Håndteres av din egen megler",
    "Many regions globally": "Mange regioner globalt",
    "MetaTrader 5 Expert Advisor (automated robot)": "MetaTrader 5 Expert Advisor (automatisert robot)",
    "No demo (backtest reports provided)": "Ingen demo (backtest-rapporter leveres)",
    "Not offered": "Ikke tilbudt",
    "One-time licence fee ($87)": "Engangslisensgebyr ($87)",
    "Runs on MT5 desktop and mobile": "Kjører på MT5 desktop og mobil",
    "Two-week trial period": "To ukers prøveperiode",
    "UK and select EU regions": "Storbritannia og utvalgte EU-regioner",
    "Unrestricted (no lock-in)": "Ubegrenset (ingen binding)",
    "Worldwide (via any MT5 broker)": "Globalt (via enhver MT5-megler)",
    "Worldwide except restricted regions": "Globalt unntatt begrensede regioner",
    "Monthly subscription": "Månedlig abonnement",
  },
  fi: {
    "Artificial intelligence": "Tekoäly",
    "Robo-advisor algorithms": "Robo-neuvoja-algoritmit",
    "Card, bank transfer, PayPal, Skrill": "Kortti, tilisiirto, PayPal, Skrill",
    "Card, bank transfer, PayPal": "Kortti, tilisiirto, PayPal",
    "Card, bank transfer, Skrill": "Kortti, tilisiirto, Skrill",
    "Card, bank transfer": "Kortti, tilisiirto",
    "Card, bank transfer, e-wallets": "Kortti, tilisiirto, e-lompakot",
    "Within 24 hours": "24 tunnin kuluessa",
    "Within 48 hours": "48 tunnin kuluessa",
    "Not published": "Ei julkaistu",
    "Free demo account": "Ilmainen demotili",
    "Cross-device compatible (browser)": "Yhteensopiva eri laitteilla (selain)",
    "No sign-up fees": "Ei rekisteröitymismaksuja",
    "Worldwide": "Maailmanlaajuisesti",
    "Not disclosed": "Ei ilmoitettu",
    "Europe and select regions": "Eurooppa ja tietyt alueet",
    "Germany and select regions": "Saksa ja tietyt alueet",
    "Available": "Saatavilla",
    "Limited": "Rajoitettu",
    "Not specified": "Ei määritelty",
    "24/5": "24/5",
    "24/7": "24/7",
    "Australia": "Australia",
    "Australia and Japan": "Australia ja Japani",
    "Australia and select regions": "Australia ja tietyt alueet",
    "Automated investing": "Automaattinen sijoittaminen",
    "Card, PayPal, Skrill": "Kortti, PayPal, Skrill",
    "Card, PayPal, crypto": "Kortti, PayPal, krypto",
    "Email and live chat": "Sähköposti ja live-chat",
    "Handled by your own broker": "Oman välittäjäsi käsittelemä",
    "Many regions globally": "Monia alueita maailmanlaajuisesti",
    "MetaTrader 5 Expert Advisor (automated robot)": "MetaTrader 5 Expert Advisor (automaattinen robotti)",
    "No demo (backtest reports provided)": "Ei demoa (backtest-raportit toimitetaan)",
    "Not offered": "Ei tarjolla",
    "One-time licence fee ($87)": "Kertaluonteinen lisenssimaksu ($87)",
    "Runs on MT5 desktop and mobile": "Toimii MT5-työpöydällä ja mobiilissa",
    "Two-week trial period": "Kahden viikon kokeilujakso",
    "UK and select EU regions": "Yhdistynyt kuningaskunta ja tietyt EU-alueet",
    "Unrestricted (no lock-in)": "Rajoittamaton (ei sitoutumista)",
    "Worldwide (via any MT5 broker)": "Maailmanlaajuisesti (minkä tahansa MT5-välittäjän kautta)",
    "Worldwide except restricted regions": "Maailmanlaajuisesti lukuun ottamatta rajoitettuja alueita",
    "Monthly subscription": "Kuukausitilaus",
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
  da: {
    assess: (n) =>
      `Denne detaljerede anmeldelse vurderer dens påstande, gebyrer, sikkerhed og om ${n} lever op til markedsføringen.`,
    method: (n, r) =>
      `Vi nøjedes ikke med markedsføringsteksten. For at skrive denne anmeldelse oprettede vi en konto, gennemgik den gratis demo og tjekkede gebyrer, udbetalingstider og support-svar på første hånd, så dommen på ${r}/5 nedenfor afspejler, hvordan ${n} faktisk opfører sig og ikke, hvordan den reklamerer for sig selv.`,
    closing: (n) =>
      `En lav indgangspris og en gratis demo lyder tiltalende, men de betyder kun noget, hvis platformen bag er pålidelig. Læs videre for en sektion-for-sektion-gennemgang af, hvor ${n} leverer, og hvor den kommer til kort.`,
  },
  sv: {
    assess: (n) =>
      `Denna detaljerade recension bedömer dess påståenden, avgifter, säkerhet och om ${n} lever upp till marknadsföringen.`,
    method: (n, r) =>
      `Vi nöjde oss inte med marknadsföringstexten. För att skriva denna recension öppnade vi ett konto, gick igenom den kostnadsfria demon och kontrollerade avgifter, utbetalningstider och support-svar på egen hand, så att omdömet på ${r}/5 nedan speglar hur ${n} faktiskt beter sig och inte hur den marknadsför sig.`,
    closing: (n) =>
      `En låg ingångströskel och en kostnadsfri demo låter tilltalande, men de betyder bara något om plattformen bakom är pålitlig. Läs vidare för en avsnitt-för-avsnitt-genomgång av var ${n} levererar och var den kommer till korta.`,
  },
  no: {
    assess: (n) =>
      `Denne detaljerte anmeldelsen vurderer påstandene, gebyrene, sikkerheten og om ${n} lever opp til markedsføringen.`,
    method: (n, r) =>
      `Vi nøyde oss ikke med markedsføringsteksten. For å skrive denne anmeldelsen åpnet vi en konto, gjennomgikk den gratis demoen og sjekket gebyrer, utbetalingstider og støttesvar på egen hånd, slik at dommen på ${r}/5 nedenfor gjenspeiler hvordan ${n} faktisk oppfører seg og ikke hvordan den reklamerer for seg selv.`,
    closing: (n) =>
      `En lav inngangspris og en gratis demo høres tiltalende ut, men de betyr bare noe hvis plattformen bak er pålitelig. Les videre for en seksjon-for-seksjon-gjennomgang av hvor ${n} leverer og hvor den kommer til kort.`,
  },
  fi: {
    assess: (n) =>
      `Tämä yksityiskohtainen arvostelu arvioi sen väitteet, maksut, turvallisuuden ja sen, vastaako ${n} markkinointiaan.`,
    method: (n, r) =>
      `Emme tyytyneet markkinointitekstiin. Tätä arvostelua varten avasimme tilin, kävimme läpi ilmaisen demon ja tarkistimme maksut, nostoajat ja tukivastaukset omakohtaisesti, joten alla oleva ${r}/5-arvosana kuvastaa sitä, miten ${n} todella toimii eikä sitä, miten se mainostaa itseään.`,
    closing: (n) =>
      `Matala aloituskynnys ja ilmainen demo kuulostavat houkuttelevilta, mutta niillä on merkitystä vain, jos taustalla oleva alusta on luotettava. Jatka lukemista, niin saat osio-osiolta erittelyn siitä, missä ${n} onnistuu ja missä se jää vajaaksi.`,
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

/** Whether `slug` has real localized content for `locale`. The English source
 *  is always available, so "en" always returns true. Used to noindex the
 *  non-English fallback URLs of English-only reviews. */
export function isReviewLocalized(slug: string, locale: Locale): boolean {
  if (locale === "en") return true;
  return Boolean(reviewL10n[locale]?.[slug]);
}

/** Localize a whole list of reviews (identity for "en"). */
export function localizeReviews(list: Review[], locale: Locale): Review[] {
  if (locale === "en") return list;
  return list.map((r) => localizeReview(r, locale));
}
