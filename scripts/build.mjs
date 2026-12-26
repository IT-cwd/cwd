import { build } from "esbuild";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { writePortfolio } from "./portfolio.mjs";

import { withBuildLock } from "./build-lock.mjs";
import { publish } from "./publish.mjs";
import { execFileSync } from "node:child_process";

const targets = ["dist", "preview"];
async function generate(stage, target) {
  const dir = stage + "/" + target;
  const offline = target === "preview";
  const options = {
    bundle: true,
    jsx: "automatic",
    external: ["/*.woff2"],
    define: { "process.env.NODE_ENV": '"production"' },
    ...(offline
      ? {
          jsxImportSource: "offline",
          alias: { "offline/jsx-runtime": "./scripts/preview-runtime.js" },
        }
      : {}),
  };
  cpSync("public", dir, { recursive: true });
  for (const font of ["inter", "manrope"]) {
    cpSync(
      `node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`,
      dir + "/" + font + ".woff2",
    );
  }
  await build({
    ...options,
    entryPoints: ["src/client.jsx"],
    minify: true,
    outfile: dir + "/site.js",
  });
  const renderer = resolve(stage, target + ".cjs");
  await build({
    ...options,
    entryPoints: ["src/render.jsx"],
    platform: "node",
    outfile: renderer,
  });
  const { pages } = (await import(pathToFileURL(renderer))).default;
  for (const [route, html] of Object.entries(pages)) {
    if (route && !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(route))
      throw Error("Invalid route " + route);
    if (offline)
      writeFileSync(
        dir + "/" + (route.replaceAll("/", "-") || "index") + ".html",
        html,
      );
    else {
      mkdirSync(dir + "/" + route, { recursive: true });
      writeFileSync(dir + "/" + route + "/index.html", html);
    }
  }
  if (offline) {
    const css = dir + "/site.css";
    writeFileSync(css, readFileSync(css, "utf8").replaceAll("url(/", "url("));
  }
  writePortfolio(dir, offline);
}
await withBuildLock(async () => {
  const stage = mkdtempSync(".build-");
  let published = false;
  try {
    for (const target of targets) await generate(stage, target);
    publish(stage, targets);
    published = true;
    console.log("Built dist/ and preview/");
  } finally {
    if (
      !published &&
      readdirSync(stage).some((name) => name.startsWith("previous-"))
    ) {
      console.error("Rollback incomplete. Previous output retained in", stage);
    } else {
      rmSync(stage, { recursive: true, force: true });
    }
  }

  // Keep the same output in place for the entire check and ZIP operation.
  if (process.argv.includes("--test") || process.argv.includes("--package")) {
    const tests = readdirSync("tests")
      .filter((name) => name.endsWith(".test.mjs"))
      .map((name) => "tests/" + name);
    execFileSync(process.execPath, ["--test", ...tests], { stdio: "inherit" });
  }
  if (process.argv.includes("--package")) await import("./package.mjs");
});
