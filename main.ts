import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I emailed his boss from his keyboard about the tuna shortage. He got a promotion. I got a spray bottle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
