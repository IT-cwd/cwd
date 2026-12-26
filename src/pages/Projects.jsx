import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { services, projects, href } from "../routes";
import { Sketch, Go, Marker } from "../components/core";
import outlines from "../content/india.json";
import positions from "../content/atlas-geometry.json";
function MapView({ items, current, select }) {
  const [zoom, set] = useState(false);
  const focus = positions[current.slug].pts[0];
  const factor = zoom && focus ? 2.3 : 1;
  const center = factor === 1 ? [415, 468] : focus;
  return (
    <div className="cartography">
      <svg
        viewBox={[
          center[0] - 415 / factor,
          center[1] - 468 / factor,
          830 / factor,
          936 / factor,
        ].join(" ")}
        aria-label="Project locations in India"
        role="group"
      >
        {outlines.map((d, i) => (
          <path key={i} d={d} fill="#d4eaf1" stroke="white" strokeWidth="2" />
        ))}
        {items.map((p) => {
          const active = p === current;
          return positions[p.slug].pts.map(([x, y], i) => (
            <g
              key={p.slug + i}
              transform={"translate(" + x + " " + y + ")"}
              tabIndex={i === 0 ? 0 : undefined}
              role="button"
              aria-label={p.short_title}
              onClick={() => select(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  select(p);
                }
              }}
            >
              <title>{p.short_title}</title>
              {p.ongoing && (
                <circle
                  r="29"
                  fill="none"
                  stroke="#0089ac"
                  strokeWidth="4"
                  className="pulse"
                />
              )}
              <circle
                r={i ? 6 : 21}
                fill={active ? "#007c98" : "#0b3458"}
                stroke="white"
                strokeWidth="3"
              />
              {!i && (
                <text
                  y="6"
                  fontSize="18"
                  fontWeight="600"
                  fill="white"
                  textAnchor="middle"
                >
                  {p.id.slice(2)}
                </text>
              )}
            </g>
          ));
        })}
      </svg>
      {focus ? (
        <button className="maptoggle" onClick={() => set(!zoom)}>
          {zoom ? <Minus /> : <Plus />}
          {zoom ? "India" : "Focus"}
        </button>
      ) : (
        <div className="offmap">Kigali, Rwanda · outside India</div>
      )}
      <small>
        Rings indicate ongoing work · Uttar Pradesh shown at state level
      </small>
    </div>
  );
}
export function Projects() {
  const [q, search] = useState(""),
    [filter, pick] = useState(""),
    [live, active] = useState(false),
    [current, select] = useState(projects[0]),
    [map, show] = useState(true);
  const items = projects.filter(
    (p) =>
      (!filter || filter === p.stage.key) &&
      (!live || p.ongoing) &&
      (p.short_title + " " + p.where + " " + p.stage.name)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const item = items.includes(current) ? current : items[0];
  return (
    <section className="frame block atlas">
      <div className="line">
        <div>
          <Marker>Project portfolio</Marker>
          <h1>
            Our work <em>in water.</em>
          </h1>
        </div>
        <div className="switch">
          {["Map", "Gallery"].map((v, i) => (
            <button key={v} aria-pressed={map === !i} onClick={() => show(!i)}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search locations or projects"
          aria-label="Search projects"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Discipline"
          value={filter}
          onChange={(e) => pick(e.target.value)}
        >
          <option value="">All disciplines</option>
          {services.map((s) => (
            <option key={s.key} value={s.key}>
              {s.name}
            </option>
          ))}
        </select>
        <label>
          <input
            type="checkbox"
            checked={live}
            onChange={(e) => active(e.target.checked)}
          />{" "}
          Ongoing only
        </label>
        <button
          onClick={() => {
            search("");
            pick("");
            active(false);
          }}
        >
          Clear
        </button>
      </div>
      {!items.length ? (
        <p role="status">
          No projects match. Clear the filters to see all twelve studies.
        </p>
      ) : map ? (
        <div className="mapgrid">
          <MapView items={items} current={item} select={select} />
          <div className="selection ink">
            <small>
              {item.id} &nbsp; / &nbsp; {item.where}
            </small>
            <h2>{item.short_title}</h2>
            <p>{item.summary}</p>
            <Go to={"project-" + item.slug}>View case study</Go>
          </div>
          <div className="scrolllist">
            {items.map((p) => (
              <button
                className="choice"
                key={p.slug}
                aria-pressed={item === p}
                onClick={() => select(p)}
              >
                <small>{p.id}</small>
                {p.short_title}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="thirds">
          {items.map((p) => (
            <a className="tile" href={href("project-" + p.slug)} key={p.slug}>
              <Sketch id={p.stage.key} />
              <small>
                {p.where}
                {p.ongoing ? " · Ongoing" : ""}
              </small>
              <h3>
                {p.short_title} <ArrowUpRight size={18} />
              </h3>
            </a>
          ))}
        </div>
      )}
      <div className="flex archive">
        <Go to="networks">Hydraulic networks</Go>
        <Go plain to="presentation">
          Slideshow
        </Go>
        <Go plain to="brochure">
          Print portfolio
        </Go>
      </div>
    </section>
  );
}
