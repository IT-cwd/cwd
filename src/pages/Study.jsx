import { useState } from "react";
import { MapPin, ArrowLeft } from "lucide-react";
import { projects, href } from "../routes";
import { Go, Marker, Next, fmt } from "../components/core";
import schemes from "../../public/networks-lite.json";
import { Measures, Visual } from "../components/StudyFigures";
export function Study({ id }) {
  const i = projects.findIndex((p) => p.slug === id),
    p = projects[i];
  const [section, change] = useState(0);
  return (
    <>
      <section className="frame block">
        <a className="back" href={href("projects")}>
          <ArrowLeft /> Projects
        </a>
        <div className="duo study">
          <div>
            <Marker>
              {p.id} / {p.stage.name}
            </Marker>
            <h1>{p.short_title}</h1>
            <p className="intro">{p.summary}</p>
            <p className="location">
              <MapPin size={18} />
              {p.where}
            </p>
            <small>{p.when}</small>
          </div>
          <Visual p={p} />
        </div>
      </section>
      <section className="ink">
        <div className="frame">
          <Measures p={p} />
        </div>
      </section>
      <section className="frame block casebody">
        <div>
          <Marker>Engineering record</Marker>
          <h2>{p.title}</h2>
          <Go plain to={"solution-" + p.stage.key}>
            Related solution
          </Go>
        </div>
        <div>
          <div className="switch">
            {["Method", "Impact", "Tools"].map((v, j) => (
              <button
                key={v}
                aria-pressed={j === section}
                onClick={() => change(j)}
              >
                {v}
              </button>
            ))}
          </div>
          <div key={section} className="enter">
            {!section ? (
              <ol>
                {p.scope_and_method.map((v, j) => (
                  <li key={j}>
                    <small>{fmt(j)}</small>
                    {v}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="intro">
                {section === 1 ? p.impact : p.tools_and_standards}
              </p>
            )}
          </div>
          {id === "karnataka-supply" && (
            <Go to="networks">Explore all 12 schemes</Go>
          )}
        </div>
      </section>
      <Next
        title="Next project"
        to={"project-" + projects[(i + 1) % projects.length].slug}
      />
    </>
  );
}
