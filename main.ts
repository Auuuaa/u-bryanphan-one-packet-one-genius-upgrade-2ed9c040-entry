// One Packet, One Genius Upgrade — a single-sentence entry.
// The upgrade: bloom tomato paste with the seasoning before any water
// goes in, so a packet bowl gains the deep, cooked-down flavour of a
// broth that simmered for hours, using one spoonful from the pantry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sentence =
  "Fry a spoonful of tomato paste with the seasoning in oil until dark, jammy and caramel-sweet, then add water and noodles: the broth turns glossy, silky, rich, and slow-simmered.";

function validate(text: string): void {
  if (text.length > 180) {
    throw new Error(`sentence is ${text.length} characters, over the 180 limit`);
  }
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text.includes("\n")) {
    throw new Error("entry must fit on one line");
  }
  if (text.trim() !== text || text.length === 0) {
    throw new Error("entry must not be empty or padded with spaces");
  }
}

validate(sentence);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;

let written = false;
if (outDir) {
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
    written = true;
  } catch {
    written = false;
  }
}
if (!written) {
  try {
    writeFileSync(join(scriptDir, "entry.txt"), sentence + "\n", "utf8");
  } catch (err) {
    console.error("could not write entry.txt:", err);
    process.exit(1);
  }
}

console.log(sentence);
console.log(`(${sentence.length} characters)`);
