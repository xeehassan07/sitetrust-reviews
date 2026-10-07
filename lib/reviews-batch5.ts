import type { Review } from "./reviews";
import { reviews5a } from "./reviews-batch5-a";
import { reviews5b } from "./reviews-batch5-b";
import { reviews5c } from "./reviews-batch5-c";

export const batch5: Review[] = [...reviews5a, ...reviews5b, ...reviews5c];
