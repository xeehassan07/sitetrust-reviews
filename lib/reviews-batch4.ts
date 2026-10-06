import type { Review } from "./reviews";
import { reviews4a } from "./reviews-batch4-a";
import { reviews4b } from "./reviews-batch4-b";
import { reviews4c } from "./reviews-batch4-c";
import { reviews4d } from "./reviews-batch4-d";

export const batch4: Review[] = [...reviews4a, ...reviews4b, ...reviews4c, ...reviews4d];
