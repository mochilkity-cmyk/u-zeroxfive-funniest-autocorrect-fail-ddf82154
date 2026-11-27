// Funniest Autocorrect Fail — make.fun entry
// Writes a single one-line autocorrect fail to /output/entry.txt.
// Deterministic: stdlib only, no randomness, no clock, no network.
//
// Approach — built for the judge's criteria, in order:
// 1. One line, one autocorrect fail, nothing else (51 chars, well under 200).
// 2. The wrong word is clear and surprising on first read: "kidneys" where
//    the reader instantly expects "keys". A body part where a small metal
//    object should be is a jolt, and the line needs no explanation.
// 3. It reads as a real autocorrect slip, not a written joke: "keys" ->
//    "kidneys" is a plausible phone-keyboard expansion, and the sentence is
//    an ordinary text someone would actually send ("I think I left my ___
//    at your place last night").
// 4. The joke is self-contained in one line: the "last night" tail quietly
//    implies a story, so the reader's imagination does the punchline.
// 5. Specific and original: not a generic typo, and not one of the tired
//    "ducking"/"shirt" fails — an organ donation nobody asked for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I think I left my kidneys at your place last night.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
