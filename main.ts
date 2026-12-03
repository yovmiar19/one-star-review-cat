// One-Star Review, Written by the Cat
// make.fun competition: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes one one-star review (~20 words) in the voice of a house cat about
// its owner's work-from-home setup to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. His standing desk never stands. I sleep on the keyboard, he Zooms over my naps. Lunch is late.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 130 characters,
// not only whitespace. Fail loudly here rather than ship an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${REVIEW.length} chars, outside the 1-130 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
