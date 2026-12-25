import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2030, every family group chat will have three AI assistants, two deepfake grandmas, and one real uncle still sending 'good morning' GIFs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
