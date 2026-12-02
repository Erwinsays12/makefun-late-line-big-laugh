// Late Line, Big Laugh — entry program (program/v1).
// Writes one short line, the funniest excuse for being late to work,
// to /output/entry.txt. The line is the champion of a 14-candidate
// head-to-head tournament judged by the competition's own rubric
// (on-subject late-for-work excuse, sharpest twist, freshest,
// shortest and punchiest, straight-faced and believable).
// Deterministic: no clock, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A goose blocked my driveway for forty minutes. I negotiated. The goose won.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-140
// characters that is not only white space. Fail loudly instead of
// writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `Entry line fails the gate: ${LINE.length} characters, must be 1-140 and non-blank.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
