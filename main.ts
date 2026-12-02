// last-words-one-percent-line — make.fun entry for
// "Last Words at One Percent"
// (u-jackxyz72-last-words-at-one-percent-e9892506)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   Three candidates, three mechanisms (v3.4):
//   (a) first-person battery + insider words + emotional payoff:
//       "I held 1% for forty minutes so you could finish that text.
//       You're welcome. Tell the charger I did my best. Goodbye."
//   (b) one concrete object + one specific detail (WINNER):
//       "Your alarm was set for 6 a.m. I died at 5:58. Sweet dreams."
//   (c) meta / title-as-entry + closing reversal:
//       "Last words at one percent: 'You kept saying just one more
//       video. This is me saying no.'"
//   Blind pairwise on the judge brief (criteria in order):
//   (b) beats (a) — the 5:58 alarm kill is a sharper, more specific
//   punch than the warm 1% hold; (b) beats (c) — no label prefix
//   (the brief says a title/label wrapped around it helps it none),
//   and a fresher idea; (a) beats (c) narrowly on criterion 1.
//   Meta did not win outright, not submitted.
//   Self-check: who got hurt? The owner — oversleeps, misses the
//   6 a.m. alarm. Tone petty/funny, not dark.
//   v2 restructures the writer into small functions; the emitted
//   entry.txt bytes are unchanged (sha256 4eb68f30…).

import { mkdirSync, writeFileSync } from "node:fs";

function lastWords(): string {
  const alarm = "6 a.m.";
  const diedAt = "5:58";
  return `Your alarm was set for ${alarm} I died at ${diedAt}. Sweet dreams.`;
}

function writeEntry(text: string, path: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(lastWords(), "/output/entry.txt");
