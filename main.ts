import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Excuse — entry text (148 characters, one sentence).
const ENTRY =
  "We are delaying our biggest game again because playtesters keep marrying the shopkeeper, and the wedding cutscene is now longer than the main quest.";

// The gate only judges entry.txt when it holds 1-200 characters: refuse
// to write anything outside that range instead of submitting a text the
// judge can never score.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
