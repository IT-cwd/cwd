import { useState } from "react";
import { img, url } from "../config/site";
import { services, sectors } from "../content/solutions.json";
import { Button } from "./Button";
import { Card } from "./Card";
export function Solutions({ home = false }) {
  const [sector, set] = useState(""),
    [use, setUse] = useState("");
  return (
    <section className="wrap block">
      <div className="label">
        {home ? "What we do" : "Explore our solutions"}
      </div>
      <h2>Water engineering solutions</h2>
      {home ? (
        <p className="lead">
          We help public agencies, developers and industrial teams plan reliable
          water supplies, protect sites from flooding and restore lakes and
          rivers.
        </p>
      ) : (
        <div className="actions">
          <select
            aria-label="Sector"
            value={sector}
            onChange={(e) => {
              set(e.target.value);
              setUse("");
            }}
          >
            <option value="">All sectors</option>
            {Object.keys(sectors).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <select
            aria-label="Use case"
            value={use}
            onChange={(e) => {
              setUse(e.target.value);
              set("");
            }}
          >
            <option value="">All use cases</option>
            {services.flatMap((s) =>
              s.uses.map((t) => <option key={t}>{t}</option>),
            )}
          </select>
        </div>
      )}
      <div className="grid" data-reveal-stagger>
        {services
          .filter(
            (s) =>
              (!sector || sectors[sector].includes(s.key)) &&
              (!use || s.uses.includes(use)),
          )
          .map(({ key: k, name, pic, uses: tags }) => (
            <Card
              key={k}
              title={name}
              pic={img(pic)}
              to={url("solutions/" + k)}
            >
              {!home && <p>{tags.join(" · ")}</p>}
            </Card>
          ))}
      </div>
      {home && <Button to="/solutions/">All Solutions</Button>}
    </section>
  );
}
