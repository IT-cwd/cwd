import { Shell, Directory, Marker } from "./components/core";
import { Careers } from "./pages/Careers";
import { Contact } from "./pages/Contact";
import { Portal } from "./pages/Portal";
import { Insights } from "./pages/Insights";
import { Note } from "./pages/Note";
import { Home } from "./pages/Home";
import { Company } from "./pages/Company";
import { Solutions } from "./pages/Solutions";
import { Service } from "./pages/Service";
import { Projects } from "./pages/Projects";
import { Study } from "./pages/Study";
import { Networks } from "./pages/Networks";
import { Collection } from "./pages/Collection";
function Pages() {
  return (
    <section className="frame block">
      <Marker>Site directory</Marker>
      <h1>
        All <em>pages.</em>
      </h1>
      <Directory visual />
    </section>
  );
}
const screens = {
  index: Home,
  company: Company,
  solutions: Solutions,
  solution: Service,
  projects: Projects,
  project: Study,
  careers: Careers,
  contact: Contact,
  portal: Portal,
  insights: Insights,
  insight: Note,
  networks: Networks,
  presentation: Collection,
  brochure: Collection,
  directory: Pages,
};
export function App({ page }) {
  const [group, ...rest] = page.split("-");
  const Screen = screens[group];
  return (
    <Shell page={page}>
      <Screen id={rest.join("-")} print={group === "brochure"} />
    </Shell>
  );
}
