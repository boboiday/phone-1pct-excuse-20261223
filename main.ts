// One line, one percent, one last chance to plead before the screen goes dark.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "At 1% I can either shut down quietly or text your ex 'u up?' first. Guess which one I'm leaning toward.";

const limit = 140;
const length = [...excuse].length;
if (length > limit) {
  throw new Error(
    `Last-words overflow: this dying phone rambled to ${length} characters, past the ${limit}-character lifeline.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
