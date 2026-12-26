import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { projects } from "../content/projects.json";
import { services } from "../content/solutions.json";
import { Button } from "../components/Button";
import { Banner } from "../components/Banner";
import { ProjectDrawing } from "../components/ProjectDrawing";
import { ProjectFigures } from "../components/ProjectFigures";
import { url } from "../config/site";

function Impact({ text }) {
  return (
    <div className="project-impact">
      <div className="label">Project impact</div>
      <p>{text}</p>
    </div>
  );
}

export function Project({ id }) {
  const index = projects.findIndex((p) => p.slug === id);
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="case-study">
      <Banner
        tag={p.stage.name}
        title={p.title}
        pic={services.find((s) => s.key === p.stage.key).pic}
      >
        <div className="project-meta">
          <span>
            <MapPin size={18} />
            {p.where}
          </span>
          <span>
            <CalendarDays size={18} />
            {p.when}
          </span>
        </div>
      </Banner>
      <div className="wrap">
        <a className="link back-projects" href="/projects/">
          <ArrowLeft /> All projects
        </a>
        <section className="project-overview">
          <div>
            <h2 className="label">Project overview</h2>
            <p className="project-summary">{p.summary}</p>
            <ProjectFigures figures={p.headline_figures} />
          </div>
          {p.image ? (
            <ProjectDrawing project={p} />
          ) : (
            <Impact text={p.impact} />
          )}
        </section>
      </div>
      <section className="project-method">
        <div className="wrap">
          <div>
            <h2>Scope and method</h2>
            <ol>
              {p.scope_and_method.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            {p.image && <Impact text={p.impact} />}
            <h3>Tools and standards</h3>
            <p>{p.tools_and_standards}</p>
            {id === "karnataka-supply" && (
              <Button to="/networks.html">Explore the networks</Button>
            )}
          </div>
        </div>
      </section>
      <div className="wrap project-next">
        <a href={url("projects/" + next.slug)}>
          <span>
            <small>Next project</small>
            {next.short_title}
          </span>
          <ArrowRight />
        </a>
      </div>
    </article>
  );
}
