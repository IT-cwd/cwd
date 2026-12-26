import { execFileSync } from "node:child_process";
import { renameSync, rmSync } from "node:fs";
const temp = ".team-" + process.pid + ".zip";
try {
  execFileSync("zip", ["-qr", temp, "preview", "-x", "*/.DS_Store"]);
  renameSync(temp, "CWD-team-preview.zip");
  console.log("Created CWD-team-preview.zip");
} finally {
  rmSync(temp, { force: true });
}
