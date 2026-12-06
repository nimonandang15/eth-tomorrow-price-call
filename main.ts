// ETH Tomorrow: Sharpest Price Call Wins $3
// Entry program for u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.
// Writes one short ETH forecast for the next day to /output/entry.txt.
// Deterministic: no network, no clock, no randomness. The call below was
// written from CoinGecko market data pulled 2026-12-06 ~12:00 UTC:
// ETH $1,409.52, +2.71% / 24h, -12.9% / 7d, -36.9% / 30d,
// 24h range $1,253.92 - $1,416.89, 24h volume $28.7B.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH trades $1,460-$1,480 tomorrow. After a -37% month and -13% week, " +
  "ETH washed out to $1,254, then snapped back 12% in a day on $28.7B " +
  "volume - a capitulation low, not a drift: dip buyers absorbed the " +
  "sell-off and shorts are covering into strength, and the $1,417 high " +
  "already cleared the first supply shelf. Momentum carries through " +
  "$1,420 resistance toward $1,460-$1,480. Wrong if ETH prints an hourly " +
  "close below $1,380 - that breaks the bounce structure and re-opens " +
  "the $1,254 low.";

const MIN_CHARS = 1;
const MAX_CHARS = 600;

function main(): void {
  if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${ENTRY.length}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (!/\$\d[\d,]*-\$\d/.test(ENTRY)) {
    throw new Error("entry must name a concrete price target range");
  }
  if (!/below \$1,380/.test(ENTRY)) {
    throw new Error("entry must name a concrete invalidation level");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
