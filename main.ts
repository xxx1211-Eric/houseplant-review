// Seasonal Commitment — entry for make.fun "Your Houseplant's One-Line Review of You"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "\u2605\u2605\u2606\u2606\u2606 Watered me like a fire drill \u2014 panic, flood, vanish for nine days. The light is lovely, the commitment is seasonal. I have started leaning toward the neighbour's window.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
