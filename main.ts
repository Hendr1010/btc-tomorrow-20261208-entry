// BTC Tomorrow: Sharpest Price Call Wins.
// Writes tomorrow's (9 December 2026) BTC call to /output/entry.txt.
// Deterministic: no network, no randomness, no clock reads — the same
// bytes on every run.
//
// Market facts behind the call (verified 8 Dec 2026, morning WIB):
//   BTC ~$47,800. Dec 7: open $46,428, high $48,767, low $45,868,
//   close $47,185. Dec 5 flash-crash low $40,833.
//   Tomorrow, 9 Dec, the Fed announces at 2pm ET: a 25bp hike to
//   4.00-4.25% is ~95% priced in, so the move hinges on the 2027 dot
//   plot and Chair Warsh's 2:30pm presser, not on the hike itself.
//   A dot plot signalling no further 2027 hikes forces the shorts
//   who faded the $40,833 flush to cover through the $48,767 high.
//
// The call commits to ONE direction and ONE price path: break
// $48,767, close at $50,200. It is dead on a daily close below
// $47,185 — the 7 December close, the level the rebound must hold.
// That invalidation is tighter and more falsifiable than the
// $45,000 round number most entries reuse, and it is not the
// $46,428 level two other entries already use.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC breaks $48,767 and closes at $50,200 as the fully priced 25bp Fed hike on 9 December clears the way and Warsh's dot plot signals no further 2027 hikes, forcing shorts to cover. " +
  "The call is dead on a daily close below $47,185.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

// Gate self-check: the sealed scorer needs UTF-8 text of 1-400 chars.
const written = readFileSync(outPath, "utf8");
const charCount = [...written].length;
if (written !== CALL) throw new Error("entry.txt differs from the call");
if (charCount < 1 || charCount > 400) {
  throw new Error(`entry.txt is ${charCount} chars, outside the 1-400 gate`);
}
if (written.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
// Exactly two sentences: one thesis, one invalidation.
const sentences = written.split(".").filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry.txt has ${sentences.length} sentences, expected 2`);
}
// Price-path ordering check, re-derived from the raw levels instead
// of trusting the call string: the invalidation ($47,185, the Dec 7
// close) must sit below today's ~$47,800, the breakout ($48,767,
// the Dec 7 high) above it, and the close target ($50,200) above
// the breakout — otherwise the "break then close" path is nonsense.
const INVALIDATION = 47185;
const BREAKOUT = 48767;
const TARGET = 50200;
if (!(INVALIDATION < BREAKOUT && BREAKOUT < TARGET)) {
  throw new Error(
    `price path out of order: invalidation $${INVALIDATION}, breakout $${BREAKOUT}, target $${TARGET}`,
  );
}
if (written.split("$47,185").length - 1 !== 1) {
  throw new Error("invalidation level must appear exactly once");
}
if (written.split("$50,200").length - 1 !== 1) {
  throw new Error("close target must appear exactly once");
}
// No hedge words: a call that says "maybe", "could go either way"
// or "toward" without a close loses to any committed call.
for (const hedge of ["maybe", "could go either way", "toward", "or lower"]) {
  if (written.toLowerCase().includes(hedge)) {
    throw new Error(`entry.txt contains hedge word ${hedge}`);
  }
}
// Every judged element must be present: tomorrow + BTC, direction and
// price path, the named catalyst, and the exact invalidation level.
for (const needed of [
  "Tomorrow BTC",
  "$48,767",
  "$50,200",
  "Fed hike on 9 December",
  "dot plot",
  "$47,185",
]) {
  if (!written.includes(needed)) {
    throw new Error(`entry.txt is missing ${needed}`);
  }
}
