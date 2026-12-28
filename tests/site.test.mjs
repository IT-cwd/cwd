import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import {
  address,
  email,
  phone,
  links,
  socialLinks,
} from "../src/config/site.js";
import { webPath, filePath, aliases } from "../src/config/paths.js";
const read = (f) => readFileSync(f, "utf8");
const json = (f) => JSON.parse(read("src/content/" + f + ".json"));
const { projects, asOf } = json("projects");
const { sectors, services } = json("solutions");
const keys = readdirSync("preview")
  .filter(
    (f) =>
      f.endsWith(".html") &&
      !["access.html", "employee-login.html"].includes(f),
  )
  .map((f) => f.slice(0, -5));
test("Both outputs contain the same fully rendered pages with valid links", () => {
  assert.ok(keys.length >= 33);
  for (const key of keys) {
    const html = read("dist/" + filePath(webPath(key)));
    const preview = read("preview/" + key + ".html");
    assert.equal(
      html.split('<div id="cwd">')[1],
      preview
        .split('<div id="cwd">')[1]
        .replace(
          /href="([a-z0-9-]+)\.html"/g,
          (_, page) => 'href="' + webPath(page) + '"',
        ),
      key,
    );
    for (const alias of aliases(key))
      assert.equal(read("dist/" + filePath(alias)), html, alias);
    for (const [, path] of html.matchAll(/(?:src|href|data-art)="(\/[^"]+)"/g))
      assert.ok(existsSync("dist/" + filePath(path)), key + " " + path);
    const footer = html.split("<footer>")[1].split("</footer>")[0];
    for (const value of [
      `© ${new Date().getFullYear()} Clear Water Dynamics Private Limited`,
      address,
      "mailto:" + email,
      "tel:" + phone.replaceAll(" ", ""),
      "Quick links",
      "Follow us",
      ...Object.values(socialLinks),
    ])
      assert.ok(footer.includes(value), key + " footer missing " + value);
    assert.equal((footer.match(/data:image\/svg\+xml/g) || []).length, 4);
    assert.doesNotMatch(footer, /<iframe/);
  }
});
test("Legacy bookmarks and ERP redirects still work", () => {
  for (const [url, key] of Object.entries({
    careers: "careers",
    about: "company",
    pages: "directory",
    blog: "insights",
    "customer-portal": "portal",
    "projects/kigali": "project-kigali",
    "blog/models": "insight-models",
  }))
    assert.ok(
      read("dist/" + url + "/index.html").includes('data-page="' + key + '"'),
    );
  for (const key of ["access", "employee-login"]) {
    for (const file of [
      "preview/" + key + ".html",
      "dist/" + key + "/index.html",
    ])
      assert.ok(read(file).includes("0;url=" + links.employee));
    assert.ok(
      !read("dist/directory/index.html").includes('href="/' + key + "/"),
    );
  }
  assert.ok(!read("dist/portal/index.html").includes(links.employee));
});
test("Project map, figures, disciplines and state-only locations agree", () => {
  const feed = JSON.parse(read("dist/project-map.json"));
  assert.equal(feed.asOf, asOf);
  assert.equal(feed.projects.length, projects.length);
  const map = read("dist/projects/index.html");
  const available = services.map((s) => s.key);
  for (const k of Object.values(sectors).flat())
    assert.ok(available.includes(k));
  for (const p of projects) {
    assert.ok(available.includes(p.stage.key));
    const item = feed.projects.find((x) => x.key === p.slug);
    assert.equal(item.ongoing, p.ongoing);
    assert.equal(item.title, p.title);
    if (p.where.includes("Uttar Pradesh")) {
      assert.equal(item.level, "state");
      assert.equal(item.pts.length, 1);
      assert.deepEqual(item.sites, []);
    }
    if (item.level !== "offmap")
      assert.ok(map.includes('aria-label="' + p.short_title + '"'), p.slug);
    const html = read("dist/projects/" + p.slug + "/index.html");
    assert.equal(html.includes('class="lightbox"'), Boolean(p.image));
    for (const f of p.headline_figures)
      assert.ok(html.includes(f.label), p.slug + " " + f.label);
    assert.ok(
      read("dist/solutions/" + p.stage.key + "/index.html").includes(
        'href="/projects/' + p.slug + '/"',
      ),
    );
  }
});

test("Responsive header logos are available online and offline", () => {
  for (const name of ["cwd-logo", "cwd-logo-no-tagline"]) {
    const path = "/img/brand/" + name + ".svg";
    const svg = read("public" + path);
    assert.equal(read("dist" + path), svg);
    assert.ok(read("preview/illustrations.css").includes(
      "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64"),
    ));
    for (const key of keys)
      assert.ok(read("preview/" + key + ".html").includes(`data-art="${path}"`), key);
  }
});

test("Every page uses the official CWD mark on a light favicon background", () => {
  const icon = read("dist/img/brand/cwd-favicon.svg");
  assert.ok(icon.includes('fill="white"'));
  assert.equal(icon, read("public/img/brand/cwd-favicon.svg"));
  assert.doesNotMatch(icon, /<image/);
  const offline =
    "data:image/svg+xml;base64," + Buffer.from(icon).toString("base64");
  for (const key of keys) {
    for (const [file, url] of [
      ["dist/" + filePath(webPath(key)), "/img/brand/cwd-favicon.svg"],
      ["preview/" + key + ".html", offline],
    ]) {
      assert.ok(
        read(file).includes(
          `<link rel="icon" type="image/svg+xml" href="${url}">`,
        ),
        file,
      );
    }
  }
});
