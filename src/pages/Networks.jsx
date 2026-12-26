import { useState } from "react";
import { Go, Marker, Pair } from "../components/core";
import schemes from "../../public/networks-lite.json";
const colors = ["#94f2ff", "#428eda", "#fdbf77"];
export function Networks() {
  const [i, change] = useState(0),
    [shown, toggle] = useState([true, true, true]);
  function pick(idx) {
    change(idx);
    toggle([true, true, true]);
  }
  const n = schemes[i],
    edge = n.half * 1.07;
  return (
    <section className="frame block">
      <Marker>Karnataka · Drinking water</Marker>
      <h1>
        Inside the <em>network.</em>
      </h1>
      <div className="duo network">
        <div className="ink diagram">
          <svg
            viewBox={[-edge, -edge, 2 * edge, 2 * edge].join(" ")}
            aria-label={"Pipe layout for " + n.name}
          >
            <g transform="scale(1 -1)">
              {n.lines.map(
                ([group, w, pts], j) =>
                  shown[group] && (
                    <polyline
                      key={j}
                      points={pts.join(" ")}
                      fill="none"
                      stroke={colors[group]}
                      vectorEffect="non-scaling-stroke"
                      strokeWidth={group === 0 ? 1.6 : 1}
                    />
                  ),
              )}
            </g>
          </svg>
          <div className="flex">
            {["Pumping", "Gravity", "Distribution"].map((t, j) => (
              <button
                key={t}
                disabled={shown[j] && shown.filter(Boolean).length === 1}
                aria-pressed={shown[j]}
                style={{ color: colors[j] }}
                onClick={() => toggle(shown.map((v, k) => (k === j ? !v : v)))}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div>
          <Pair i={i} total={schemes.length} change={pick} />
          <h2>{n.name}</h2>
          <select
            aria-label="Water scheme"
            value={i}
            onChange={(e) => pick(+e.target.value)}
          >
            {schemes.map((v, j) => (
              <option value={j} key={j}>
                {v.name}
              </option>
            ))}
          </select>
          <p>
            {n.district} · {n.source}
          </p>
          {[
            [n.km + " km", "Modelled pipes"],
            [n.mld + " MLD", "Treated water demand"],
            [n.pop.toLocaleString("en-IN"), "Design population in " + n.year],
          ].map(([v, t]) => (
            <div className="datum" key={t}>
              {t}
              <b>{v}</b>
            </div>
          ))}
          <p>
            Each scheme uses its own scale. Select a pipe type below the drawing
            to hide or show that layer.
          </p>
          <Go plain to="project-karnataka-supply">
            Read the project
          </Go>
        </div>
      </div>
    </section>
  );
}
