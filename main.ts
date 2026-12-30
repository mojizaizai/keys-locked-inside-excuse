import fs from "fs";
import path from "path";

// One sentence, in the keys' own voice: an excuse with a guilty streak,
// a concrete everyday detail, and the turn saved for the last words.
// The gate wants UTF-8 text of 1-200 characters at /output/entry.txt;
// MAKEFUN_OUTPUT_DIR only redirects that directory for local runs.
const sentence =
  "In our defense, we fell asleep in your linty coat pocket, the latch clicked, and the warm side of the door adopted us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), sentence + "\n", "utf8");
