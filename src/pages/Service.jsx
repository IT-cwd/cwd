import questions from "../content/questions.json";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { services, sectors, projects, href } from "../routes";
import { fmt, Sketch, Go, Next, Marker, WorkRows } from "../components/core";
export function Service({ id }) {
  const index = services.findIndex((s) => s.key === id),
    item = services[index];
  const [step, change] = useState(0);
  const work = projects.filter((p) => p.stage.key === id);
  return (
    <>
      <section className="frame block duo">
        <div>
          <a href={href("solutions")}>
            <Marker>Solutions / {fmt(index)}</Marker>
          </a>
          <h1>{item.name}</h1>
          <p className="intro">{item.copy}</p>
          <Go to="contact">Discuss a project</Go>
        </div>
        <Sketch id={id} />
      </section>
      <section className="ink">
        <div className="frame block duo">
          <div>
            <Marker>Applications</Marker>
            <h2>Design questions</h2>
            {item.uses.map((u, i) => (
              <button
                key={u}
                className="choice"
                aria-pressed={i === step}
                onClick={() => change(i)}
              >
                {u}
                <ArrowRight />
              </button>
            ))}
          </div>
          <div className="question enter" key={step}>
            <small>{fmt(step)} / 03</small>
            <h2>{questions[id][step][0]}</h2>
            <p>{questions[id][step][1]}</p>
          </div>
        </div>
      </section>
      <section className="frame block">
        <Marker>Relevant sectors</Marker>
        <div className="chips">
          {Object.keys(sectors)
            .filter((k) => sectors[k].includes(id))
            .map((k) => (
              <span key={k}>{k}</span>
            ))}
        </div>
        <h2>In practice</h2>
        <WorkRows items={work} />
        {id === "supply" && <Go to="networks">Inspect the hydraulic models</Go>}
      </section>
      <Next
        title="Next discipline"
        to={"solution-" + services[(index + 1) % 6].key}
      />
    </>
  );
}
