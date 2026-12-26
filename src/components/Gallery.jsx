import featured from "../content/featured-projects.json";
import { useState } from "react";
import { Map, Waves } from "lucide-react";
import { img, url } from "../config/site";
import { projects } from "../content/projects.json";
import { services } from "../content/solutions.json";
import { Button } from "./Button";
import { Card } from "./Card";

export function Gallery({ stage = "", all = false }) {
  const [filter, set] = useState(stage);
  return (
    <section className="wrap block">
      <div className="label">Project portfolio</div>
      <h2>
        {all
          ? "Flagship projects"
          : stage
            ? "Related projects"
            : "Selected projects"}
      </h2>
      {all && (
        <div className="actions">
          <select
            aria-label="Filter projects"
            value={filter}
            onChange={(e) => set(e.target.value)}
          >
            <option value="">All solutions</option>
            {services.map((s) => (
              <option key={s.key} value={s.key}>
                {s.name}
              </option>
            ))}
          </select>
          <a className="link" href="#atlas">
            <Map />
            Interactive map
          </a>
          <a className="link" href="/networks.html">
            <Waves />
            Pipe networks
          </a>
        </div>
      )}
      <div className="grid" data-reveal-stagger>
        {(all || stage
          ? projects
          : featured.map((slug) => projects.find((p) => p.slug === slug))
        )
          .filter((p) => !filter || p.stage.key === filter)
          .map((p) => (
            <Card
              key={p.slug}
              title={p.short_title}
              sub={p.where}
              pic={
                p.image
                  ? p.image
                  : img(services.find((s) => s.key === p.stage.key).pic)
              }
              to={url("projects/" + p.slug)}
            />
          ))}
      </div>
      {!all && <Button to="/projects/">All Projects</Button>}
    </section>
  );
}
