import type { Review } from "./reviews";
import { reviews3a } from "./reviews-batch3-a";
import { reviews3b } from "./reviews-batch3-b";
import { reviews3c } from "./reviews-batch3-c";
import { reviews3d } from "./reviews-batch3-d";

export const batch3: Review[] = [...reviews3a, ...reviews3b, ...reviews3c, ...reviews3d];
