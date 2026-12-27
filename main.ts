import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Butter the outer faces of sourdough, layer sharp cheddar with mozzarella inside, cook low and slow in a dry skillet pressing gently, flip once when deep golden, rest a minute, slice diagonally.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry.length);
