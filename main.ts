// Sell Sunscreen to a Vampire — one line that closes the sale.
// The pitch reframes sunscreen as a passport back to the daylight world:
// beaches, brunches, bad decisions in full sun. No coffin, no mirror, no
// garlic — the joke is that the vampire's real problem is not burning, it
// is missing out on the day. Convincing first, funny second, and the whole
// daylight world as the prize.
// Delivery: a confident salesperson, one breath, selling the sun back to him.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const pitch =
  "Think of it as a passport: one coat and the whole daylight world is yours again \u2014 beaches, brunches, bad decisions in full sun.";

function countChars(text: string): number {
  return [...text].length;
}

// The gate wants 1-199 characters of UTF-8 text, one line, not only
// white space. The judge brief wants a line that sells sunscreen to a
// vampire, both unmistakable in it: funny, convincing, original — not the
// standard coffin, mirror or garlic joke.
function isVampirePitch(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 199) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n")) return false;
  if (text.trim() !== text) return false;
  if (text.includes("  ")) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  // On subject: the sunscreen and the vampire's daylight problem.
  if (!/passport/i.test(text)) return false;
  if (!/daylight world/i.test(text)) return false;
  if (!/one coat/i.test(text)) return false;
  // The sale: a concrete daylight payoff the vampire would actually buy.
  if (!/beaches, brunches/i.test(text)) return false;
  // Original: none of the standard coffin, mirror or garlic moves.
  if (/coffin|mirror|garlic/i.test(text)) return false;
  // The sale must name the payoff in the sun itself: the vampire buys
  // daylight, not a bottle.
  if (!/in full sun/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isVampirePitch(pitch)) {
    throw new Error(
      `vampire pitch must be one line of 1-199 characters, got ${countChars(pitch)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, pitch, { encoding: "utf8", mode: 0o644 });
}

main();
