import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Excuse — entry text (148 characters, one sentence).
const ENTRY =
  "We are delaying our biggest game again because playtesters keep marrying the shopkeeper, and the wedding cutscene is now longer than the main quest.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
