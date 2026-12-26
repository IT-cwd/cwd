import { nav } from "./config/site";
import { services } from "./content/solutions.json";
import { projects } from "./content/projects.json";
import articles from "./content/articles.json";
export const routes = {
  ...nav,
  "": "Water Resources Engineering",
  "customer-portal": "Customer portal",
  ...Object.fromEntries([
    ...projects.map((p) => ["projects/" + p.slug, p.short_title]),
    ...services.map((s) => ["solutions/" + s.key, s.name]),
    ...articles.map((a) => ["blog/" + a.slug, a.title]),
  ]),
};
