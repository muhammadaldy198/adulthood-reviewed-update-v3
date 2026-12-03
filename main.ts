import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Adulthood update: five friends, 214 texts, six weeks arranging to cancel dinner.";

if (entry.length < 1 || entry.length > 160) throw new Error("entry length out of gate");
if (entry.split(/\s+/).length > 25) throw new Error("entry over 25 words");
if (/[\r\n]/.test(entry)) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
