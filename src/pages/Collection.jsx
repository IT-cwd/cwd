import { useState } from "react";
import { Printer } from "lucide-react";
import { projects } from "../routes";
import { Go, Marker, Pair } from "../components/core";
import { Measures, Visual } from "../components/StudyFigures";
export function Collection({ print }) {
  const [i, set] = useState(0);
  return (
    <section className="frame block collection">
      <div className="line">
        <Marker>{print ? "Project handbook" : "Selected assignments"}</Marker>
        {print ? (
          <button className="go" onClick={() => window.print()}>
            <Printer /> Print or save PDF
          </button>
        ) : (
          <Pair i={i} total={12} change={set} />
        )}
      </div>
      {(print ? projects : [projects[i]]).map((p) => (
        <article key={p.slug} className="enter">
          <div className="duo">
            <div>
              <small>
                {p.id} / {p.where}
              </small>
              <h2>{p.short_title}</h2>
              <p>{p.summary}</p>
              <p>{p.impact}</p>
              <Go plain to={"project-" + p.slug}>
                View full study
              </Go>
            </div>
            <Visual p={p} />
          </div>
          <Measures p={p} />
        </article>
      ))}
    </section>
  );
}
