import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2030, family group chats will have three AI assistants, two deepfake grandmas, and one real uncle still blasting 'good morning' GIFs at 5 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
