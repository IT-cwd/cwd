import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync(file, "utf8");
const readJSON = (file) => JSON.parse(read(file));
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
export function writeFeed(dir) {
  const { asOf } = readJSON("src/content/projects.json");
  writeFileSync(
    dir + "/project-map.json",
    JSON.stringify({ asOf, projects: atlasData() }),
  );
}
