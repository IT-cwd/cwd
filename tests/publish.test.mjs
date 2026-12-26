import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { publish } from "../scripts/publish.mjs";

test("a failed second rename restores both previous outputs", (t) => {
  const root = mkdtempSync(join(tmpdir(), "cwd-publish-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ["dist", "preview", "stage/dist"]) {
    mkdirSync(join(root, dir), { recursive: true });
    writeFileSync(join(root, dir, "index.html"), dir);
  }
  assert.throws(() => publish(join(root, "stage"), ["dist", "preview"], root), {
    code: "ENOENT",
  });
  for (const dir of ["dist", "preview"]) {
    assert.equal(readFileSync(join(root, dir, "index.html"), "utf8"), dir);
  }
});

test("concurrent Node processes cannot publish at the same time", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "cwd-lock-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const moduleURL = new URL("../scripts/build-lock.mjs", import.meta.url).href;
  const childCode = `
 import {withBuildLock} from "${moduleURL}";
 import {mkdirSync,rmdirSync} from "node:fs";
 await withBuildLock(async()=>{
   mkdirSync("in-progress");
   await new Promise(resolve=>setTimeout(resolve,100));
   rmdirSync("in-progress");
 });`;
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  const run = () =>
    promisify(execFile)(
      process.execPath,
      ["--input-type=module", "-e", childCode],
      { cwd: root, timeout: 10000 },
    );
  await Promise.all([run(), run(), run()]);
});
