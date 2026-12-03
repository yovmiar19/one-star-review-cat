// One-Star Review, Written by the Cat
// make.fun competition: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes one one-star review (~20 words) in the voice of a house cat about
// its owner's work-from-home setup to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. His standing desk never stands. I sleep on the keyboard, he Zooms over my naps. Lunch is late.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
