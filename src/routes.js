import { services, sectors } from "./content/solutions.json";
import { projects } from "./content/projects.json";
import articles from "./content/articles.json";
import {
  email,
  phone,
  address,
  links,
  linkedin,
  socialLinks,
} from "./config/site";
export {
  services,
  sectors,
  projects,
  articles,
  email,
  phone,
  address,
  links,
  linkedin,
  socialLinks,
};
export const primary = {
  company: "Company",
  solutions: "Solutions",
  projects: "Projects",
  careers: "Careers",
  insights: "Insights",
};
export const site = {
  index: "Home",
  ...primary,
  contact: "Contact",
  portal: "Customer portal",
  networks: "Water supply networks",
  presentation: "Portfolio presentation",
  brochure: "Print portfolio",
  directory: "All pages",
};
export const groups = {
  "Explore CWD": site,
  "Engineering specialisms": Object.fromEntries(
    services.map((s) => ["solution-" + s.key, s.name]),
  ),
  "Case studies": Object.fromEntries(
    projects.map((p) => ["project-" + p.slug, p.short_title]),
  ),
  "Field notes": Object.fromEntries(
    articles.map((a) => ["insight-" + a.slug, a.title]),
  ),
};
export const routes = Object.assign({}, ...Object.values(groups));
import { webPath } from "./config/paths.js";
export const href = (key) => (__OFFLINE__ ? key + ".html" : webPath(key));
