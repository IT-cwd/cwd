import { watch } from "node:fs";
import { spawnSync } from "node:child_process";
function rebuild() {
  const result = spawnSync(process.execPath, ["scripts/build.mjs"], {
    stdio: "inherit",
  });
  return result.status === 0;
}
if (!rebuild()) process.exit(1);
await import("./server.mjs");
let timer;
for (const folder of ["src", "public"]) {
  watch(folder, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (rebuild()) console.log("Refresh the browser to see your changes.");
      else console.error("Build failed. Fix the error and save again.");
    }, 200);
  });
}
