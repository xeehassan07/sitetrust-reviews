import type { Review } from "./reviews";
import { reviews11a } from "./reviews-batch11-a";
import { reviews11b } from "./reviews-batch11-b";
import { reviews11c } from "./reviews-batch11-c";
import { reviews11d } from "./reviews-batch11-d";

export const batch11: Review[] = [
  ...reviews11a,
  ...reviews11b,
  ...reviews11c,
  ...reviews11d,
];
