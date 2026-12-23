// phone-at-3-percent: one-line make.fun Mini entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string = "I'm at 3%: tell your mother you love her now, because in ninety seconds I'm becoming a very expensive mirror.";
const limit: number = 140;
if (line.length > limit) {
  throw new Error(`line too long: ${line.length} > ${limit}`);
}
try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync(dirname("output/entry.txt"), { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
console.log(line);
