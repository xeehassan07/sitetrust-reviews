// ============================================================================
// COMPARISON PAIRS
// ----------------------------------------------------------------------------
// Curated head-to-head match-ups for "/compare/{a}-vs-{b}" pages. Only pairs
// that make sense as a search query are listed; the full cross-product would
// be thin, spammy content. Each pair is normalized alphabetically by slug so
// "a-vs-b" and "b-vs-a" resolve to a single canonical URL.
// ============================================================================

import { getReview, type Review } from "./reviews";

export type ComparisonPair = {
  slug: string;
  a: Review;
  b: Review;
};

// `[slugA, slugB]` — order here does not matter, it is normalized below.
const PAIR_SLUGS: [string, string][] = [
  ["kapiton-fluxar", "proinvest-polska"],
  ["kapiton-fluxar", "filarnix"],
  ["kapiton-fluxar", "orlen-holding"],
  ["kapiton-fluxar", "vartomir"],
  ["proinvest-polska", "orlen-holding"],
  ["orlen-holding", "falcon-kapstead"],
  ["vartomir", "piorun-kapitura"],
  ["piorun-kapitura", "filarnix"],
  ["nurtowin", "falcon-kapstead"],
  ["nordiqo", "filarnix"],
  ["renda-do-povo", "greywood-finviora"],
  ["polar-zinsmere", "ausvortaxtechai"],
  ["ausvortaxtechai", "zukunft-treuhand"],
  ["zukunft-treuhand", "greywood-finviora"],
];

export function comparisonPairs(): ComparisonPair[] {
  return PAIR_SLUGS.map(([s1, s2]) => {
    const a = getReview(s1);
    const b = getReview(s2);
    if (!a || !b) {
      throw new Error(`Comparison pair references an unknown review: ${s1} / ${s2}`);
    }
    // Canonical order: alphabetical by slug.
    const [first, second] = [a, b].sort((x, y) => x.slug.localeCompare(y.slug));
    return {
      slug: `${first.slug}-vs-${second.slug}`,
      a: first,
      b: second,
    };
  });
}
