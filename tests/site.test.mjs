import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { links, nav } from "../src/config/site.js";
const read = (file) => readFileSync(file, "utf8");
const content = (name) => JSON.parse(read("src/content/" + name + ".json"));
const { projects } = content("projects");
const { services, sectors } = content("solutions");
const articles = content("articles");
const pages = [
  ...Object.keys(nav),
  "customer-portal",
  "access",
  "employee-login",
  ...projects.map((p) => "projects/" + p.slug),
  ...services.map((s) => "solutions/" + s.key),
  ...articles.map((a) => "blog/" + a.slug),
];
test("Content references and slugs are consistent", () => {
  assert.equal(new Set(pages).size, pages.length);
  const ids = new Set(projects.map((p) => p.slug));
  const keys = new Set(services.map((s) => s.key));
  for (const id of [
    ...content("featured-projects"),
    ...articles.map((a) => a.project),
  ])
    assert.ok(ids.has(id), id);
  for (const key of [
    ...Object.values(sectors).flat(),
    ...projects.map((p) => p.stage.key),
  ])
    assert.ok(keys.has(key), key);
  for (const { logo } of content("clients").clients)
    assert.ok(existsSync("public" + logo), logo);
  for (const { pic } of [...articles, ...services])
    assert.ok(existsSync("public/img/photos/" + pic + ".jpg"), pic);
});
for (const dir of ["preview", "dist"]) {
  const file = (route) =>
    dir +
    "/" +
    (dir === "preview"
      ? (route.replaceAll("/", "-") || "index") + ".html"
      : (route ? route + "/" : "") + "index.html");
  test(dir + " contains all routes and local files", () => {
    for (const route of pages) assert.ok(existsSync(file(route)), route);
    for (const path of readdirSync(dir, { recursive: true }).filter(
      (f) => f.endsWith(".html") || f.endsWith(".css"),
    )) {
      const html = read(dir + "/" + path);
      assert.doesNotMatch(html, /__PROJECTS?[_A-Z]*__|__NETWORKS__|up_2d\.jpg/);
      for (const [, ref] of html.matchAll(
        /(?:\b(?:src|href)="|url\(["']?)([^"'()\s<>]+)/g,
      )) {
        if (/^(?:[a-z]+:|#|\/\/)/i.test(ref)) continue;
        if (dir === "preview") assert.ok(!ref.startsWith("/"), ref);
        const url = new URL(ref, "https://cwd.test/" + path);
        const local = resolve(
          dir,
          "." + url.pathname + (url.pathname.endsWith("/") ? "index.html" : ""),
        );
        assert.ok(existsSync(local), path + " references " + ref);
      }
    }
  });
  test(
    dir + " keeps employee redirects separate from the customer portal",
    () => {
      for (const key of ["access", "employee-login"])
        assert.ok(
          read(file(key)).includes('content="0;url=' + links.employee + '"'),
        );
      assert.doesNotMatch(
        read(file("")),
        /Employee Login|http-equiv="refresh"/i,
      );
      assert.match(read(file("")), /Customer Portal/);
      assert.doesNotMatch(
        read(file("customer-portal")),
        /http-equiv="refresh"/,
      );
    },
  );
  test(dir + " map matches project pages", () => {
    const atlas = read(dir + "/atlas.html");
    const map = JSON.parse(atlas.match(/const P = (.*);/)[1]);
    for (const p of projects) {
      const entry = map.find((e) => e.key === p.slug);
      assert.equal(entry.title, p.title);
      if (p.where.includes("Uttar Pradesh")) assert.equal(entry.level, "state");
      assert.ok(atlas.includes('data-p="' + p.slug + '"'), p.slug);
    }
  });
}

test("Social links include their artwork in both builds", () => {
  for (const file of ["dist/index.html", "preview/index.html"]) {
    const footer = read(file).split('<footer class="site-footer">')[1];
    for (const name of ["Facebook", "Instagram", "Twitter", "LinkedIn"]) {
      const link = footer
        .split('aria-label="' + name + '"')[1]
        ?.split("</a>")[0];
      assert.ok(link, file + " missing " + name);
      assert.match(
        link,
        /<svg[^>]*width="32"[^>]*height="32"[^>]*><path [^>]*d="M[^"]{100,}"/,
      );
    }
  }
});

test("Published map feed, pins and ongoing markers match the portfolio", () => {
  const feed = JSON.parse(read("dist/project-map.json"));
  assert.equal(feed.asOf, content("projects").asOf);
  assert.equal(feed.projects.length, projects.length);
  for (const dir of ["dist", "preview"]) {
    const page = read(
      dir === "dist" ? "dist/projects/index.html" : "preview/projects.html",
    );
    assert.ok(
      page.indexOf('id="atlas"') >= 0 &&
        page.indexOf('id="atlas"') < page.indexOf("Flagship projects"),
    );
    const atlas = read(dir + "/atlas.html");
    assert.deepEqual(
      JSON.parse(atlas.match(/const P = (.*);/)[1]),
      feed.projects,
    );
    const pins = Array.from(
      atlas.matchAll(
        /<g class="mk pin [^"]*" data-p="([^"]+)"[^>]*>(.*?)<\/g>/g,
      ),
    );
    for (const project of projects) {
      const item = feed.projects.find((p) => p.key === project.slug);
      const pin = pins.find((match) => match[1] === project.slug);
      assert.equal(Boolean(pin), item.level !== "offmap", project.slug);
      if (pin)
        assert.equal(
          pin[2].includes('class="pulse"'),
          project.ongoing,
          project.slug,
        );
      if (item.level === "state") {
        assert.equal(item.pts.length, 1);
        assert.deepEqual(item.sites, []);
      }
    }
  }
});

test("Case studies and map details show matching project measurements", () => {
  const feed = JSON.parse(read("dist/project-map.json"));
  for (const project of projects) {
    const figures = project.headline_figures;
    const row = feed.projects.find((p) => p.key === project.slug);
    assert.deepEqual(
      row.stats,
      figures.map((f) => [
        [f.value, f.unit].filter(Boolean).join(" "),
        f.label,
      ]),
    );
    for (const path of [
      "dist/projects/" + project.slug + "/index.html",
      "preview/projects-" + project.slug + ".html",
    ]) {
      const html = read(path);
      assert.equal((html.match(/<dd>/g) || []).length, figures.length);
      assert.equal(html.includes("<dialog"), Boolean(project.image));
      assert.ok(html.includes('class="project-impact"'));
      assert.ok(!html.includes('class="fact"'));
    }
  }
});
