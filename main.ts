// The Router's Alibi — make.fun entry (u-adzinsyariif-the-router-s-alibi-28df300e)
// Node 22, stdlib only. Writes one original single-line comedy excuse,
// in the voice of a home Wi-Fi router, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I killed the Wi-Fi mid-finale because the smart fridge won't stop bragging about its ice — and nobody thanks the box carrying this house.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Gate: 1–140 characters (JS string length = code units; the entry uses
// only BMP characters, so this equals the character count), non-blank,
// exactly one line. Anything outside the gate is refused, not trimmed.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outFile}`);
