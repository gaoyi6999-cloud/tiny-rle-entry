import { spawnSync } from "node:child_process";
const result = spawnSync("node", ["main.mjs"], { stdio: "inherit" });
process.exit(result.status ?? 0);
console.log("RLE done.");
