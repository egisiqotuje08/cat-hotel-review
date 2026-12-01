// Cat Hotel Review: One Line, No Mercy — make.fun entry.
// Writes one line to /output/entry.txt: a cat reviewing its human
// the way a guest reviews a hotel stay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "3 stars. Bed sighs when I knead its belly. Unprofessional.";

// Why this line: the human is the stay itself — the bed. Kneading a
// belly is unmistakably feline, the sigh is the human's one
// review-worthy offence, and "Unprofessional" judges the staff in
// hotel language. No stock material: no knocked glass, no 3am
// feeding, no cardboard box. 58 characters, so it also wins the
// fewer-bytes tie-break against longer lines that land the same joke.

// Gate self-check: 1-159 characters, one line, not only whitespace.
// Count code points rather than UTF-16 units so the check matches
// the gate's character count.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
