import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My backup plan is a family peace treaty: snacks become currency, Monopoly becomes the government, and whoever flips the board is exiled to the porch until the Wi-Fi returns and grants them amnesty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
