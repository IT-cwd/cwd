import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync(file, "utf8");
const readJSON = (file) => JSON.parse(read(file));
const inline = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

// Only geometry is specific to the supplied SVG. All editorial fields come from the project record.
function atlasData() {
  const { projects } = readJSON("src/content/projects.json");
  const geometry = readJSON("src/content/atlas-geometry.json");
  return projects.map((p) => {
    const position = geometry[p.slug];
    if (!position) throw Error("Missing atlas geometry for " + p.slug);
    if (p.where.includes("Uttar Pradesh") && position.level !== "state")
      throw Error("Use state-level locations for Uttar Pradesh");
    return {
      id: p.id,
      key: p.slug,
      stage: p.stage.key,
      stageNo: p.stage.no,
      stageName: p.stage.name,
      title: p.title,
      short: p.short_title,
      where: p.where,
      who: p.client_or_programme,
      when: p.when,
      ongoing: p.ongoing,
      stats: p.headline_figures.map((f) => [
        [f.value, f.unit].filter(Boolean).join(" "),
        f.label,
      ]),
      summary: p.summary,
      impact: p.impact,
      img: p.image?.replace("/img/", "") ?? null,
      alt: p.image_alt ?? "",
      cap: p.image_caption ?? "",
      ...position,
    };
  });
}
function row(p) {
  return `<li><button type="button" class="pl" data-p="${p.key}" data-stage="${p.stage}"><span class="pl-n bg-${p.stage}">${escape(p.id.replace("P-", ""))}</span><span class="pl-t">${escape(p.short)}${p.ongoing ? " <em>Ongoing</em>" : ""}</span><span class="pl-w">${escape(p.where)}</span></button></li>`;
}
// Points use the coordinate system of the supplied India SVG.
// The first point carries the project number. Additional points represent sites.
function markers(p) {
  const [first, ...others] = p.pts;
  if (!first) return "";
  const state = p.level === "state";
  const point = (coords, i) => {
    const [x, y] = coords;
    const label = escape(p.sites[i] || "").replaceAll('"', "&quot;");
    const attrs = `data-p="${p.key}" data-x="${x}" data-y="${y}" data-t="${label}" transform="translate(${x},${y})"`;
    if (i)
      return `<g class="mk dot s-${p.stage}" ${attrs}><circle r="4.8" filter="url(#sh)"/></g>`;
    const shape = state
      ? '<circle class="b" r="11.5" filter="url(#sh)"/>'
      : '<path class="b" d="M0,0C-2.6,-7.6 -11,-12.4 -11,-22A11,11 0 1 1 11,-22C11,-12.4 2.6,-7.6 0,0Z" filter="url(#sh)"/>';
    const title = escape(
      [p.short, p.where, state ? "state level" : "", p.ongoing ? "ongoing" : ""]
        .filter(Boolean)
        .join(", "),
    ).replaceAll('"', "&quot;");
    return `<g class="mk pin ${state ? "sl" : ""} s-${p.stage}" ${attrs} tabindex="0" role="button" aria-label="${title}">${p.ongoing ? `<circle class="pulse" cy="${state ? 0 : -22}" r="13"/>` : ""}${shape}<text y="${state ? 4 : -18}">${escape(p.id.replace("P-", ""))}</text></g>`;
  };
  return others.map((v, i) => point(v, i + 1)).join("") + point(first, 0);
}
function connections(p) {
  const [first, ...others] = p.pts;
  if (!others.length) return "";
  return (
    `<g class="lk s-${p.stage}${p.key === "lakes" ? " far" : ""}" data-p="${p.key}">` +
    ["c", ""]
      .map((c) =>
        others
          .map(
            ([x, y]) =>
              `<line class="${c}" x1="${first[0]}" y1="${first[1]}" x2="${x}" y2="${y}"/>`,
          )
          .join(""),
      )
      .join("") +
    "</g>"
  );
}

export function writePortfolio(dir, offline) {
  const data = atlasData();
  const { asOf } = readJSON("src/content/projects.json");
  const snapshot = { asOf, projects: data };
  if (!offline)
    writeFileSync(dir + "/project-map.json", JSON.stringify(snapshot));
  const atlas = read("src/templates/atlas.html")
    .replace("__DATE__", () => inline(asOf))
    .replace("__PINS__", () => data.map(markers).join(""))
    .replace("__CONNECTIONS__", () => data.map(connections).join(""))
    .replace("__PROJECTS__", () => inline(data))
    .replace("__PROJECT_LIST__", () => data.map(row).join(""))
    .replace(
      "__PROJECT_LINK__",
      offline ? "'projects-' + p.key + '.html'" : "'/projects/' + p.key + '/'",
    );
  const networks = read("src/templates/networks.html")
    .replace("__PROJECTS_URL__", offline ? "projects.html" : "/projects/")
    .replace("__NETWORKS__", () =>
      offline
        ? "Promise.resolve(" +
          inline(readJSON("public/networks-lite.json")) +
          ")"
        : "fetch('networks-lite.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()})",
    );
  writeFileSync(dir + "/atlas.html", atlas);
  writeFileSync(dir + "/networks.html", networks);
}
