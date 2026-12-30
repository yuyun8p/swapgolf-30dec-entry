import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(inputDir + "/" + name, "utf8");
  const lines = text.split("\n");
  lines.pop();
  const swapped = lines.map((line) => {
    const chars = Array.from(line);
    for (let i = 0; i + 1 < chars.length; i += 2) {
      const held = chars[i];
      chars[i] = chars[i + 1];
      chars[i + 1] = held;
    }
    return chars.join("");
  });
  writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), swapped.join("\n") + "\n");
}
