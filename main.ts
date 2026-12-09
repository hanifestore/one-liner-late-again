// Late Again: The One-Line Excuse-Off — u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef
//
// One line, one sentence, 1-140 characters. This program writes the excuse
// to /output/entry.txt. The line is a single incident built on one named
// object — a lorry full of live bees — and the punch is a consequence, not
// a reversal: nobody on the ring road was overtaking it, so the speaker
// had no way past it. No numbers, no quote, no stock traffic/alarm/bus
// line: the delay is the bees, and the reason holds up at second glance
// because beekeepers really do move live hives by lorry.
//
// Machine (per makefun-winning-patterns §1.12): single incident with one
// named object. Deliberate deviation from our previous excuse entry (which
// used a quote plus a repeated phrase and two clock times): zero numbers,
// no quoted speech, and the last clause is a new fact — the queue's
// behaviour — rather than an echo of the setup.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I was late because I got stuck behind a lorry full of live bees, and nobody on the ring road was overtaking that.";

// Self-check the bounty gate before writing: UTF-8 text, 1-140 characters,
// not only whitespace, one sentence, one line, and no link or wallet-like
// string smuggled in. Fail loudly instead of writing a line the sealed
// scorer would refuse.
const length = [...EXCUSE].length;
if (length < 1 || length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${length} characters, outside the 1-140 gate`);
}
if (EXCUSE.split(".").filter((p) => p.trim().length > 0).length !== 1) {
  throw new Error("excuse must be exactly one sentence");
}
if (/[\r\n]/.test(EXCUSE) || /https?:\/\//.test(EXCUSE)) {
  throw new Error("excuse must be a single line with no link in it");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${length} characters to /output/entry.txt`);
