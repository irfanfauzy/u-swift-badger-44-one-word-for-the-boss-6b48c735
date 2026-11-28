// One Word for the Boss — make.fun entry (u-swift-badger-44-one-word-for-the-boss-6b48c735)
// Writes exactly one word describing the boss to /output/entry.txt.
// The word: "Hoverer" — the boss who is always standing right behind
// your chair, reading your screen over your shoulder. One word, no
// spaces, no caption: it has to land on its own.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Hoverer";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
