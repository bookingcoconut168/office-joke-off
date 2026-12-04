// office-joke-off entry: writes one original one-sentence office joke.
// Node 22, stdlib only. Deterministic: fixed string, same output every run.
// Why this joke: premise is spreadsheet chaos — someone sorts the shared
// sheet "by vibes", so Q3 lands in column Z next to a cell that just says
// 'trust me'. Picked after ~8 variants; one variant was dropped because its
// premise duplicated another entry from the same sponsor. Gate: 1-199 chars,
// exactly 1 line, no trailing newline, deterministic.
import * as fs from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const joke =
  "Someone sorted the shared spreadsheet by vibes, and now Q3 lives in column Z next to a cell that just says 'trust me.'";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, joke, "utf8");
console.log(`wrote ${joke.length} chars to ${outDir}/entry.txt`);
