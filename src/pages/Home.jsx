import { useState } from "react";
import { Plus, ArrowUpRight, ArrowRight } from "lucide-react";
import { services, projects, href } from "../routes";
import {
  photo,
  fmt,
  Art,
  Sketch,
  Go,
  Pair,
  Marker,
  WorkRows,
} from "../components/core";
import { stats } from "../content/company.json";
import { Voices } from "../components/Voices";
export function Home() {
  const [s, set] = useState(0);
  const current = services[s];
  return (
    <>
      <section className="frame landing">
        <div>
          <Marker>Clear Water Dynamics</Marker>
          <h1>
            Engineering
            <br />
            <em>every drop.</em>
          </h1>
          <p className="intro">
            From a city’s first drainage survey to the last village tank, we
            design how water moves through communities.
          </p>
          <div className="flex">
            <Go to="projects">Explore the work</Go>
            <Go plain to="company">
              Meet CWD
            </Go>
          </div>
        </div>
        <div className="watershed">
          <Art
            src="/img/watershed.jpg"
            cls="basinart"
            label="Illustration of a connected river basin"
          />
          {[
            [80, 35],
            [26, 72],
            [22, 28],
            [62, 33],
            [46, 76],
            [67, 60],
          ].map(([x, y], i) => (
            <a
              className="pin"
              key={i}
              style={{ left: x + "%", top: y + "%" }}
              href={href("solution-" + services[i].key)}
              aria-label={services[i].name}
            >
              <Plus size={17} />
              <span>{services[i].name}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="ink">
        <div className="frame figures">
          {stats.map((item) => (
            <div key={item.label}>
              <b>{item.value}</b>
              {item.label}
            </div>
          ))}
        </div>
      </section>
      <section className="frame block duo">
        <div>
          <div className="line">
            <Marker>Water engineering</Marker>
            <Pair i={s} total={services.length} change={set} />
          </div>
          <h2>Follow the water.</h2>
          {services.map((item, i) => (
            <button
              className="choice"
              key={item.key}
              aria-pressed={s === i}
              onClick={() => set(i)}
            >
              <small>{fmt(i)}</small>
              {item.name}
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
        <div key={current.key} className="enter">
          <Sketch id={current.key} />
          <p>{current.copy}</p>
          <Go plain to={"solution-" + current.key}>
            Explore {current.name.toLowerCase()}
          </Go>
        </div>
      </section>
      <section className="mist">
        <div className="frame block">
          <Marker>Portfolio</Marker>
          <h2>Projects in focus</h2>
          <WorkRows items={[projects[1], projects[3], projects[6]]} />
          <Go to="projects">All projects</Go>
        </div>
      </section>
      <Voices />
      <a className="waterline" href={href("contact")}>
        <Art src={photo("cwd-water")} />
        <div className="frame">
          <h2>
            Talk to our engineers <ArrowUpRight />
          </h2>
        </div>
      </a>
    </>
  );
}
