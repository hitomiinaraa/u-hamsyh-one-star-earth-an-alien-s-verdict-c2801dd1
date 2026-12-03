import { mkdirSync, writeFileSync } from "node:fs";
// Revision pass: entry text unchanged.

const review =
  "Arrived expecting primitive charm, but the bipeds seal themselves in rolling metal boxes to travel 200 metres for warm bean water. One star; the planet is fine, the commuting is not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
