import type { Review } from "./reviews";
import { reviews10a } from "./reviews-batch10-a";
import { reviews10b } from "./reviews-batch10-b";

export const batch10: Review[] = [
  ...reviews10a,
  ...reviews10b,
];
