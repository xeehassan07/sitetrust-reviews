// ============================================================================
// #MS-LEAD REVIEW FORM STRINGS
// ----------------------------------------------------------------------------
// Translated strings + country config for the review-page lead form
// (`components/ReviewLeadForm.tsx`). The English source of truth lives in
// that component; this module supplies per-locale copies.
//
// A locale is LIVE only when listed in `LEAD_FORM_LOCALES`. The review page
// renders the form when the locale is live AND the review has localized
// content (English always passes the latter check), so English-only fallback
// pages never show a translated form.
//
// Rolling out a new language = add its dictionary below + append the locale
// to `LEAD_FORM_LOCALES`.
// ============================================================================

import type { Locale } from "./config";

export type LeadFormCountry = {
  /** Option value / country code. Empty string = "Other". */
  code: string;
  /** Visible option label, e.g. "Deutschland +49". */
  label: string;
  /** Dial code used to normalise the phone number, e.g. "+49". */
  dial: string;
  /** Example phone number shown as the input placeholder, e.g. "0151 23456789". */
  hint: string;
};

export type LeadFormStrings = {
  /** Badge above the title (variant B). */
  pill: string;
  /** Card heading (variant B). */
  title: string;
  /** Card subtitle (variant B). */
  subtitle: string;
  /** Three bullet points under the subtitle (variant B). */
  ticks: string[];
  firstNameLabel: string;
  firstNamePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  countryLabel: string;
  phoneLabel: string;
  phonePlaceholder: string;
  /** Phone placeholder for the plain form (variant A), incl. example. */
  phoneA: string;
  /** Submit button, designed card (variant B). */
  submit: string;
  /** Submit button, plain form (variant A). */
  submitA: string;
  /** Three trust badges under the button (variant B). */
  trust: string[];
  /** Privacy note (both variants). */
  fine: string;
  /** Risk warning title + body (variant B). */
  riskTitle: string;
  riskBody: string;
  /** Status messages shown by the inline script. */
  sending: string;
  success: string;
  errorFallback: string;
  /** Prefix for client-side validation errors, e.g. "Please fill in your ". */
  validationPrefix: string;
  /** Human-readable field names for validation messages. */
  fieldNames: { first_name: string; last_name: string; email: string; phone: string };
  /** Country select options, in display order. The first entry is preselected. */
  countries: LeadFormCountry[];
};

const en: LeadFormStrings = {
  pill: "Free call · No obligation",
  title: "Talk to a specialist before you sign up",
  subtitle:
    "Get a free call. A specialist explains how the platform works, every cost and the risks, so you can decide with the full picture.",
  ticks: ["Takes 30 seconds", "No card details", "A real person calls you"],
  firstNameLabel: "First name",
  firstNamePlaceholder: "Alex",
  lastNameLabel: "Last name",
  lastNamePlaceholder: "Smith",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  countryLabel: "Country",
  phoneLabel: "Phone number",
  phonePlaceholder: "07700 900123",
  phoneA: "Phone with country code, e.g. +44 7700 900123",
  submit: "Request my free call",
  submitA: "Sign up",
  trust: ["\u{1F512} Secure form", "No payment details", "Free, no obligation"],
  fine: "We will use these details to contact you about this check and related offers.",
  riskTitle: "Trading involves risk.",
  riskBody: "You can lose some or all of the money you put in.",
  sending: "Sending...",
  success: "Thank you. A specialist will call you, usually within one working day.",
  errorFallback: "Something went wrong. Please try again in a few minutes.",
  validationPrefix: "Please fill in your ",
  fieldNames: {
    first_name: "first name",
    last_name: "last name",
    email: "email",
    phone: "phone",
  },
  countries: [
    { code: "GB", label: "UK +44", dial: "+44", hint: "07700 900123" },
    { code: "AU", label: "Australia +61", dial: "+61", hint: "0412 345 678" },
    { code: "CA", label: "Canada +1", dial: "+1", hint: "416 555 0123" },
    { code: "IE", label: "Ireland +353", dial: "+353", hint: "085 123 4567" },
    { code: "NZ", label: "New Zealand +64", dial: "+64", hint: "021 123 4567" },
    { code: "", label: "Other", dial: "", hint: "+44 7700 900123" },
  ],
};

const de: LeadFormStrings = {
  pill: "Kostenloser Anruf · Unverbindlich",
  title: "Sprechen Sie mit einem Spezialisten, bevor Sie sich anmelden",
  subtitle:
    "Erhalten Sie einen kostenlosen Anruf. Ein Spezialist erklärt, wie die Plattform funktioniert, alle Kosten und die Risiken – damit Sie mit dem vollständigen Bild entscheiden können.",
  ticks: [
    "Dauert 30 Sekunden",
    "Keine Kartendaten nötig",
    "Eine echte Person ruft Sie an",
  ],
  firstNameLabel: "Vorname",
  firstNamePlaceholder: "Max",
  lastNameLabel: "Nachname",
  lastNamePlaceholder: "Müller",
  emailLabel: "E-Mail-Adresse",
  emailPlaceholder: "sie@beispiel.de",
  countryLabel: "Land",
  phoneLabel: "Telefonnummer",
  phonePlaceholder: "0151 23456789",
  phoneA: "Telefonnummer mit Ländervorwahl, z. B. +49 151 23456789",
  submit: "Kostenlosen Rückruf anfordern",
  submitA: "Anmelden",
  trust: [
    "\u{1F512} Sicheres Formular",
    "Keine Zahlungsdaten",
    "Kostenlos und unverbindlich",
  ],
  fine: "Wir verwenden diese Angaben, um Sie zu dieser Prüfung und zugehörigen Angeboten zu kontaktieren.",
  riskTitle: "Handel ist mit Risiken verbunden.",
  riskBody:
    "Sie können einen Teil oder das gesamte eingesetzte Geld verlieren.",
  sending: "Wird gesendet...",
  success:
    "Vielen Dank. Ein Spezialist ruft Sie in der Regel innerhalb eines Werktags an.",
  errorFallback:
    "Etwas ist schiefgelaufen. Bitte versuchen Sie es in ein paar Minuten erneut.",
  validationPrefix: "Bitte füllen Sie die folgenden Felder aus: ",
  fieldNames: {
    first_name: "Vorname",
    last_name: "Nachname",
    email: "E-Mail-Adresse",
    phone: "Telefonnummer",
  },
  countries: [
    { code: "DE", label: "Deutschland +49", dial: "+49", hint: "0151 23456789" },
    { code: "GB", label: "Vereinigtes Königreich +44", dial: "+44", hint: "07700 900123" },
    { code: "AU", label: "Australien +61", dial: "+61", hint: "0412 345 678" },
    { code: "CA", label: "Kanada +1", dial: "+1", hint: "416 555 0123" },
    { code: "IE", label: "Irland +353", dial: "+353", hint: "085 123 4567" },
    { code: "NZ", label: "Neuseeland +64", dial: "+64", hint: "021 123 4567" },
    { code: "", label: "Sonstiges", dial: "", hint: "+44 7700 900123" },
  ],
};

const fr: LeadFormStrings = {
  pill: "Appel gratuit · Sans engagement",
  title: "Parlez à un spécialiste avant de vous inscrire",
  subtitle:
    "Recevez un appel gratuit. Un spécialiste vous explique le fonctionnement de la plateforme, tous les coûts et les risques, pour que vous puissiez décider en toute connaissance de cause.",
  ticks: [
    "Prend 30 secondes",
    "Aucune carte requise",
    "Une vraie personne vous appelle",
  ],
  firstNameLabel: "Prénom",
  firstNamePlaceholder: "Jean",
  lastNameLabel: "Nom",
  lastNamePlaceholder: "Dupont",
  emailLabel: "Adresse e-mail",
  emailPlaceholder: "vous@exemple.fr",
  countryLabel: "Pays",
  phoneLabel: "Numéro de téléphone",
  phonePlaceholder: "06 12 34 56 78",
  phoneA: "Numéro de téléphone avec indicatif pays, ex. +33 6 12 34 56 78",
  submit: "Demander mon appel gratuit",
  submitA: "S'inscrire",
  trust: [
    "\u{1F512} Formulaire sécurisé",
    "Aucune donnée de paiement",
    "Gratuit et sans engagement",
  ],
  fine: "Nous utiliserons ces informations pour vous contacter au sujet de cette vérification et des offres associées.",
  riskTitle: "Le trading comporte des risques.",
  riskBody:
    "Vous pouvez perdre une partie ou la totalité de l'argent investi.",
  sending: "Envoi en cours...",
  success:
    "Merci. Un spécialiste vous appellera, généralement sous un jour ouvré.",
  errorFallback:
    "Une erreur s'est produite. Veuillez réessayer dans quelques minutes.",
  validationPrefix: "Veuillez remplir les champs suivants : ",
  fieldNames: {
    first_name: "Prénom",
    last_name: "Nom",
    email: "Adresse e-mail",
    phone: "Numéro de téléphone",
  },
  countries: [
    { code: "FR", label: "France +33", dial: "+33", hint: "06 12 34 56 78" },
    { code: "GB", label: "Royaume-Uni +44", dial: "+44", hint: "07700 900123" },
    { code: "AU", label: "Australie +61", dial: "+61", hint: "0412 345 678" },
    { code: "CA", label: "Canada +1", dial: "+1", hint: "416 555 0123" },
    { code: "IE", label: "Irlande +353", dial: "+353", hint: "085 123 4567" },
    { code: "NZ", label: "Nouvelle-Zélande +64", dial: "+64", hint: "021 123 4567" },
    { code: "", label: "Autre", dial: "", hint: "+33 6 12 34 56 78" },
  ],
};

export const leadFormStrings: Partial<Record<Locale, LeadFormStrings>> = { en, de, fr };

/** Locales whose review pages currently render the #ms-lead form. */
export const LEAD_FORM_LOCALES: readonly Locale[] = ["en", "de", "fr"];

export function getLeadFormStrings(locale: Locale): LeadFormStrings | undefined {
  return leadFormStrings[locale];
}

/** Whether the review page should render the lead form for this locale. */
export function isLeadFormLocale(locale: Locale): boolean {
  return (LEAD_FORM_LOCALES as readonly string[]).includes(locale);
}
