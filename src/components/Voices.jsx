import { useState } from "react";
import { Art, Pair, Marker } from "./core";
import { clients, quotes } from "../content/clients.json";
export function Voices() {
  const [i, set] = useState(0);
  return (
    <section className="frame block">
      <div className="line">
        <Marker>Clients and collaborators</Marker>
        <Pair i={i} total={quotes.length} change={set} />
      </div>
      <blockquote className="enter" key={i}>
        “{quotes[i].text}”<cite>{quotes[i].author}</cite>
      </blockquote>
      <div className="seals">
        {clients.map((c) => (
          <Art key={c.name} src={c.logo} label={c.name} />
        ))}
      </div>
    </section>
  );
}
