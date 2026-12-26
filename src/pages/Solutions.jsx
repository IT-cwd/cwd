import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services, sectors, href } from "../routes";
import { Sketch, Go, Marker } from "../components/core";
export function Solutions() {
  const [sector, choose] = useState(""),
    [need, filter] = useState("");
  const selectable = services.filter(
    (s) => !sector || sectors[sector].includes(s.key),
  );
  const list = selectable.filter((s) => !need || s.uses.includes(need));
  return (
    <section className="frame block">
      <Marker>Solutions</Marker>
      <h1>
        Find the right <em>expertise.</em>
      </h1>
      <div className="finder">
        <div className="filters">
          <label>
            Sector
            <select
              value={sector}
              onChange={(e) => {
                choose(e.target.value);
                filter("");
              }}
            >
              <option value="">All sectors</option>
              {Object.keys(sectors).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            What do you need?
            <select value={need} onChange={(e) => filter(e.target.value)}>
              <option value="">All applications</option>
              {selectable
                .flatMap((s) => s.uses)
                .map((u) => (
                  <option key={u}>{u}</option>
                ))}
            </select>
          </label>
          <div className="line">
            <small aria-live="polite">{list.length} of 6</small>
            <button
              onClick={() => {
                choose("");
                filter("");
              }}
            >
              Reset
            </button>
          </div>
          <hr />
          <p>Have a site plan or a project brief?</p>
          <Go plain to="contact">
            Discuss your site
          </Go>
        </div>
        <div className="results">
          {list.map((s) => (
            <a key={s.key} href={href("solution-" + s.key)}>
              <Sketch id={s.key} />
              <div>
                <h2>{s.name}</h2>
                <p>{s.uses.join(" · ")}</p>
              </div>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
