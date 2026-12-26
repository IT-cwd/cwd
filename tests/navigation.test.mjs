import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { nav } from "../src/config/site.js";

const { services } = JSON.parse(
  readFileSync("src/content/solutions.json", "utf8"),
);
for (const output of ["dist", "preview"]) {
  test(output + " navigation is usable before JavaScript loads", () => {
    const pathFor = (key) =>
      output === "preview"
        ? (key.replaceAll("/", "-") || "index") + ".html"
        : key
          ? "/" + key + "/"
          : "/";
    for (const page of Object.keys(nav)) {
      const file = pathFor(page) + (output === "dist" ? "index.html" : "");
      const html = readFileSync(output + "/" + file, "utf8");
      const header = html.match(/<header\b.*?<\/header>/s)?.[0];
      assert.ok(header, file);
      assert.match(
        header,
        /<details class="mobile-menu"><summary[^>]*aria-label="Navigation menu"/,
      );
      assert.ok(header.includes('href="' + pathFor("contact") + '"'));
      for (const layout of ["desktop-links", "mobile-links"]) {
        const menu = header
          .split('class="' + layout + '"')[1]
          ?.split("</nav>")[0];
        assert.ok(menu, file + " missing " + layout);
        assert.match(menu, /<details class="solutions-menu"><summary/);
        for (const key of [
          ...Object.keys(nav).filter((k) => k !== "contact"),
          ...services.map((s) => "solutions/" + s.key),
        ]) {
          assert.ok(
            menu.includes('href="' + pathFor(key) + '"'),
            file + " " + layout + " missing " + key,
          );
        }
      }
    }
  });
}
