// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = import.meta.dirname ?? process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (env.startsWith("/")) return env;
  return resolve(ROOT, env);
}

const LINE =
  "Next week Bitcoin drops 15% after an AI agent panic-sells the whole market, then rallies past $140,000 when the same agent buys it all back and blames the intern.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(dir, "entry.txt")}`);
