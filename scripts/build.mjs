import { build } from "esbuild";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { withBuildLock } from "./build-lock.mjs";
import { publish } from "./publish.mjs";
import { writeFeed } from "./project-feed.mjs";
import { webPath, filePath, aliases } from "../src/config/paths.js";
import { links } from "../src/config/site.js";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const targets = ["dist", "preview"];
const read = (file) => readFileSync(file, "utf8");
const require = createRequire(import.meta.url);
const buildYear = new Date().getFullYear();
// Frame just the CWD monogram from the original 500 × 141 company logo.
const logo = readFileSync("public/img/brand/cwd-logo.jpg").toString("base64");
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 224">
  <rect width="224" height="224" rx="42" fill="white"/>
  <svg y="78" width="224" height="68" viewBox="17 28 224 68" overflow="hidden">
    <image width="500" height="141" href="data:image/jpeg;base64,${logo}"/>
  </svg>
</svg>`;
const iconPath = "img/brand/cwd-mark.svg";
const styles = ["foundation", "practice", "work", "people", "responsive"]
  .map((k) => read("src/styles/" + k + ".css"))
  .join("\n");
function save(dir, path, content) {
  const out = join(dir, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, content);
}
function media(dir, pages, offline) {
  const assets = new Set(
    pages.flatMap((p) =>
      Array.from(p.markup.matchAll(/data-art="([^"]+)"/g), (m) => m[1]),
    ),
  );
  for (const file of ["planning", "earthworks", "pumps"])
    assets.add("/img/photos/" + file + ".jpg");
  const images = [];
  for (const file of assets) {
    assert(/^\/img\/[\w/-]+\.(jpg|png)$/.test(file), file);
    const source = "public" + file;
    let url = file;
    if (offline) {
      let bytes = readFileSync(source);
      let type = file.endsWith(".png") ? "png" : "jpeg";
      if (!file.includes("/brand/")) {
        try {
          const width = file.includes("/clients/")
            ? 220
            : file.includes("/photos/")
              ? 960
              : null;
          bytes = execFileSync(
            "cwebp",
            [
              "-quiet",
              "-q",
              "84",
              ...(width ? ["-resize", String(width), "0"] : []),
              source,
              "-o",
              "-",
            ],
            { maxBuffer: 5000000 },
          );
          type = "webp";
        } catch (err) {
          if (err.code !== "ENOENT") throw err;
        }
      }
      url = "data:image/" + type + ";base64," + bytes.toString("base64");
    } else cpSync(source, join(dir, file));
    images.push('[data-art="' + file + '"]{background-image:url(' + url + ")}");
  }
  save(dir, "illustrations.css", images.join("\n"));
  const fonts = ["inter", "manrope"].map((name) => {
    const source =
      "node_modules/@fontsource-variable/" +
      name +
      "/files/" +
      name +
      "-latin-wght-normal.woff2";
    const path = name + ".woff2";
    if (!offline) cpSync(source, join(dir, path));
    const url = offline
      ? "data:font/woff2;base64," + readFileSync(source).toString("base64")
      : "/" + path;
    return (
      "@font-face{font-family:" +
      name +
      ";font-style:normal;font-weight:100 900;font-display:swap;src:url(" +
      url +
      ")}"
    );
  });
  save(dir, "design.css", fonts.join("\n") + styles);
  cpSync("public/licenses", join(dir, "licenses"), { recursive: true });
}
async function generate(stage, target) {
  const offline = target === "preview",
    dir = join(stage, target);
  const opts = {
    jsx: "automatic",
    loader: { ".svg": "dataurl" },
    minify: true,
    bundle: true,
    define: {
      "process.env.NODE_ENV": '"production"',
      __OFFLINE__: String(offline),
      __BUILD_YEAR__: String(buildYear),
    },
  };
  const serverFile = resolve(stage, target + ".cjs");
  await build({
    ...opts,
    entryPoints: ["src/render.jsx"],
    platform: "node",
    format: "cjs",
    outfile: serverFile,
  });
  const { pages } = require(serverFile);
  await build({
    ...opts,
    entryPoints: ["src/client.jsx"],
    outfile: join(dir, "experience.js"),
  });
  media(dir, pages, offline);
  if (!offline) {
    writeFeed(dir);
    cpSync("public/networks-lite.json", join(dir, "networks-lite.json"));
    save(dir, iconPath, favicon);
  }
  const route = (key) => (offline ? key + ".html" : webPath(key));
  const urls = new Set(pages.map((p) => route(p.page)));
  assert.equal(urls.size, pages.length);
  const base = offline ? "" : "/";
  const icon = offline
    ? "data:image/svg+xml;base64," + Buffer.from(favicon).toString("base64")
    : "/" + iconPath;
  for (const { page, title, markup } of pages) {
    assert(/^[a-z0-9-]+$/.test(page), page);
    const safeTitle = title
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safeTitle} | Clear Water Dynamics</title><meta name="description" content="${safeTitle} at Clear Water Dynamics, a water engineering consultancy in Bengaluru."><link rel="icon" type="image/svg+xml" href="${icon}"><link rel="stylesheet" href="${base}design.css"><link rel="stylesheet" href="${base}illustrations.css"><script defer src="${base}experience.js"></script></head><body data-page="${page}"><div id="cwd">${markup}</div></body></html>`;
    assert(!/NaN|undefined|data-art=""/.test(html), page);
    for (const [, link] of markup.matchAll(/href="([^"]+)"/g)) {
      if (link.startsWith("#"))
        assert(markup.includes('id="' + link.slice(1) + '"'), link);
      else if (!/^(https:|mailto:|tel:)/.test(link))
        assert(urls.has(link), page + " -> " + link);
    }
    if (offline) save(dir, route(page), html);
    else
      for (const path of [route(page), ...aliases(page)])
        save(dir, filePath(path), html);
  }
  for (const key of ["access", "employee-login"]) {
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>ERPNext</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${links.employee}"></head><body><a href="${links.employee}">Continue to ERPNext</a></body></html>`;
    save(dir, key + ".html", html);
    if (!offline) save(dir, key + "/index.html", html);
  }
  const directory = pages.find((p) => p.page === "directory").markup;
  for (const url of urls) assert(directory.includes('href="' + url + '"'), url);
  console.log(target + ": " + urls.size + " pages and two ERP redirects");
}
await withBuildLock(async () => {
  const stage = mkdtempSync(".build-");
  let published = false;
  try {
    for (const target of targets) await generate(stage, target);
    publish(stage, targets);
    published = true;
  } finally {
    if (!published && readdirSync(stage).some((f) => f.startsWith("previous-")))
      console.error("Inspect backup in " + stage);
    else rmSync(stage, { recursive: true, force: true });
  }
  if (process.argv.includes("--test") || process.argv.includes("--package")) {
    const files = readdirSync("tests")
      .filter((f) => /\.test\.[cm]js$/.test(f))
      .map((f) => "tests/" + f);
    execFileSync(process.execPath, ["--test", ...files], { stdio: "inherit" });
  }
  if (process.argv.includes("--package")) await import("./package.mjs");
});
