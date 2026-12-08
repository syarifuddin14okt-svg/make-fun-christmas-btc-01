import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: replaced a vague holiday rally guess with the actual December tape
// ($59,700 to $40,800 round trip, $46,390 weekly close, overhead supply), so
// the call grinds to $52,000 instead of squeezing.
const entry =
  "Bitcoin trades near $47,500 on 8 Dec after a violent round trip: $59,700 on 1 Dec, a weekend low of $40,800, then a 19% rebound to a $46,390 weekly close. That shape matters more than the bounce. Sellers exhausted themselves into thin December liquidity, yet every rally now meets holders who bought between $52,000 and $60,000 and want out. Halving-era issuance of roughly 450 BTC a day cannot offset ETF and treasury selling if it resumes, but it does mean a quiet tape drifts up as forced supply fades. My Christmas Day call: $52,000, range $46,000-$58,000, 55% confidence. A daily close below $40,800 kills it; a close above $58,000 means the squeeze, not the grind, won.";

const LIMIT = 800; // hard 800-character gate for the entry text

if (!entry.trim()) {
  throw new Error("Entry must not be blank (800-character gate: empty entry).");
}

const count = [...entry].length;
if (count > LIMIT) {
  throw new Error(
    `Entry is ${count} characters; exceeds the 800-character gate (limit ${LIMIT}).`,
  );
}
console.log(`Entry passes the 800-character gate: ${count}/${LIMIT} characters.`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${count} characters)`);
