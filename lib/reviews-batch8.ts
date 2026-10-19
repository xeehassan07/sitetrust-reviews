import type { Review } from "./reviews";
import { reviews8a } from "./reviews-batch8-a";
import { reviews8b } from "./reviews-batch8-b";

export const batch8: Review[] = [...reviews8a, ...reviews8b];
