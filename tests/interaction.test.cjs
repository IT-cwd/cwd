const { JSDOM, VirtualConsole } = require("jsdom");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const preview = __dirname + "/../preview/";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
async function run(target) {
  const folder = __dirname + "/../" + target + "/";
  const { webPath, filePath } = await import("../src/config/paths.js");
  const text = (f) => fs.readFileSync(folder + f, "utf8");
  let pages = 0,
    events = 0;
  for (const f of fs
    .readdirSync(preview)
    .filter(
      (x) =>
        x.endsWith(".html") &&
        !["access.html", "employee-login.html"].includes(x),
    )) {
    const errors = [];
    const log = new VirtualConsole();
    log
      .on("jsdomError", (err) => errors.push(err.message))
      .on("error", (...args) => errors.push(args.join(" ")));
    const path = target === "dist" ? filePath(webPath(f.slice(0, -5))) : f;
    const dom = new JSDOM(text(path), {
      url: "https://cwd.test/" + path,
      runScripts: "outside-only",
      virtualConsole: log,
      pretendToBeVisual: true,
    });
    const w = dom.window,
      d = w.document;
    w.HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    w.HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
    const RealDate = w.Date;
    let clock = new RealDate(2026, 11, 31, 23, 59, 59);
    if (f === "careers.html") {
      w.Date = class extends RealDate {
        constructor(...args) {
          super(...(args.length ? args : [clock.getTime()]));
        }
      };
    }
    w.eval(text("experience.js"));
    await delay(65);
    const get = (selector) => {
      const el = d.querySelector(selector);
      assert(el, f + " " + selector);
      return el;
    };
    async function click(s) {
      get(s).click();
      await delay(20);
      events++;
    }
    const check = (s, v) =>
      assert(
        get(s).textContent.includes(v),
        f + " expected " + v + " " + get(s).textContent.slice(0, 45),
      );
    if (f === "careers.html") {
      check(".copyright", "© 2026 Clear Water Dynamics Private Limited");
      clock = new RealDate(2027, 0, 1);
      w.dispatchEvent(new w.Event("pageshow"));
      await delay(20);
      check(".copyright", "© 2027 Clear Water Dynamics Private Limited");
    }
    get(".browse .page-grid");
    get(".browse .menu-lines");
    await click(".browse");
    assert(get("#site-navigation").open, f);
    for (const link of d.querySelectorAll(".mast nav a")) {
      assert(get('.drawer a[href="' + link.getAttribute("href") + '"]'), f);
    }
    await click(".drawer button");
    assert(!get("dialog").open);
    if (f === "company.html") {
      await click(".leaders button:nth-child(2)");
      check(".leaders h2", "Rajeshwar");
      const people = require("../src/content/people.json"),
        leaders = require("../src/content/team.json");
      const count = () => d.querySelectorAll("#team .person-card").length;
      assert.equal(count(), people.length + leaders.length);
      await click("#team .switch button:last-child");
      assert.equal(count(), leaders.length);
      await click("#team .switch button:first-child");
      const input = get("#team input");
      const query = async (q) => {
        Object.getOwnPropertyDescriptor(
          w.HTMLInputElement.prototype,
          "value",
        ).set.call(input, q);
        input.dispatchEvent(new w.Event("input", { bubbles: true }));
        await delay(35);
      };
      await query("GIS Analyst");
      check("#team .people-grid", "Sreevidya");
      assert.equal(
        get("#team .person-card").href,
        "https://in.linkedin.com/in/sreevidyamv",
      );
      await query("zzzzzz");
      assert.equal(count(), 0);
      await click("#team .people-count button");
      assert.equal(count(), people.length + leaders.length);
    }
    if (f === "solutions.html") {
      let el = get("select");
      el.selectedIndex = 1;
      el.dispatchEvent(new w.Event("change", { bubbles: true }));
      await delay(20);
      assert.equal(d.querySelectorAll(".results a").length, 3);
      await click(".filters button");
      assert.equal(d.querySelectorAll(".results a").length, 6);
    }
    if (f.startsWith("solution-")) {
      await click("main button:last-child");
      check(".question", "03");
    }
    if (f === "careers.html") {
      await click(".rolegrid button:last-child");
      check("#practices", "Draw the solution");
    }
    if (f === "projects.html") {
      await click(".scrolllist button:nth-child(2)");
      check(".selection", "Kigali");
      await click(".toolbar input[type=checkbox]");
      assert.equal(d.querySelectorAll(".scrolllist button").length, 1);
      await click(".switch button:last-child");
      assert.equal(d.querySelectorAll(".tile").length, 1);
    }
    if (f.startsWith("project-")) {
      await click(".switch button:nth-child(2)");
      assert(get(".casebody .intro").textContent.length > 0);
      if (d.querySelector(".drawing")) {
        await click(".drawing");
        assert(get(".lightbox").open);
        await click(".lightbox .flex");
        check(".lightbox", "Fit drawing");
      }
    }
    if (f === "insights.html") {
      await click(".editorial button:last-child");
      check(".feature", "village tank");
    }
    if (f.startsWith("insight-")) {
      const range = get("input[type=range]");
      Object.getOwnPropertyDescriptor(
        w.HTMLInputElement.prototype,
        "value",
      ).set.call(range, "9");
      range.dispatchEvent(new w.Event("input", { bubbles: true }));
      await delay(25);
      check(".experiment b", f.includes("supply") ? "45" : "9");
    }
    if (f === "networks.html") {
      await click(".pair button:last-child");
      check("main h2", "Hanur");
    }
    if (f === "presentation.html") {
      await click(".pair button:last-child");
      check("main h2", "Kigali");
    }
    if (f === "contact.html" || f === "careers.html") {
      for (let input of d.querySelectorAll("form input,form textarea"))
        input.value = input.type === "email" ? "test@example.com" : "Example";
      await click("form button");
      check(".draft", "Review your email");
      await click(".draft .enter button");
      assert(!get("form").hidden);
    }
    assert.deepEqual(errors, [], f + ": " + errors.join(" ").slice(0, 120));
    dom.window.close();
    pages++;
  }
  console.log(
    "Verified hydration and interactions on",
    pages,
    "pages with",
    events,
    "clicks",
  );
}
run("dist")
  .then(() => run("preview"))
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
