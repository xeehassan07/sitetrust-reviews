import type { Review } from "./reviews";
import { reviews12a } from "./reviews-batch12-a";
import { reviews12b } from "./reviews-batch12-b";

export const batch12: Review[] = [...reviews12a, ...reviews12b];
