// The Solana One-Liner Open: writes exactly one line of copy pitching Solana
// to /output/entry.txt. The gate allows 1-200 characters; this line is 95,
// so it passes with room to spare.
//
// The pitch names something real Solana does well — moving money anywhere in
// the world for almost nothing — and makes it concrete with a comparison any
// non-crypto reader gets instantly: the payment costs less than the text
// message announcing it. No coin, no price, no promised return; just the
// network doing its job, in words a reader could repeat to a friend.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "On Solana, sending money across the world costs less than the text you send to say you sent it.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line must be 1-200 characters, got ${chars}`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not have leading or trailing whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, "utf8");
console.log(`wrote ${out}/entry.txt (${chars} characters)`);
