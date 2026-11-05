// ============================================================================
// AUTHORS
// ----------------------------------------------------------------------------
// ⚠️  PLACEHOLDER AUTHOR — "Daniel Reeves" is a sample persona. For genuine
//     E-E-A-T, replace the name, bio and credentials below with a real person
//     (real name, real background, real photo) before relying on this page.
//     A fake author page is worse for trust than no author page at all.
// ============================================================================

import type { Locale } from "./i18n/config";

export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string[];
  expertise: string[];
};

export const authors: Author[] = [
  {
    slug: "daniel-reeves",
    name: "Daniel Reeves",
    role: "Lead Reviewer & Editor",
    bio: [
      "Daniel Reeves leads the review team at Site Trust. He opens a live account on every platform he covers, walks through sign-up and funding, and tests the interface, fees and customer support before writing a single word.",
      "He applies the same published methodology to every review, so a rating on one page means exactly the same thing as a rating on another. You can read the full scoring breakdown on our About page.",
    ],
    expertise: [
      "AI trading platforms",
      "Automated trading",
      "Crypto and stock trading",
      "Platform fees and security",
    ],
  },
];

export function getAuthor(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}

export function getAuthorByName(name: string): Author | undefined {
  return authors.find((a) => a.name === name);
}

/** Whether an author has real localized content for `locale`. Author bios are
 *  currently English-only, so only "en" returns true. */
export function isAuthorLocalized(locale: Locale): boolean {
  return locale === "en";
}
