import { useState } from "react";
import { articles } from "../routes";
import { Sketch, Marker, Go, fmt } from "../components/core";
export function Insights() {
  const [idx, set] = useState(0);
  const a = articles[idx];
  return (
    <section className="frame block">
      <Marker>Insights</Marker>
      <h1>
        Notes from <em>practice.</em>
      </h1>
      <div className="editorial">
        <div>
          <small>Explore the journal</small>
          {articles.map((v, i) => (
            <button
              key={v.slug}
              aria-pressed={idx === i}
              onClick={() => set(i)}
            >
              <small>
                {fmt(i)} — {v.category}
              </small>
              <h3>{v.title}</h3>
            </button>
          ))}
        </div>
        <div className="enter feature" key={a.slug}>
          <Sketch id={a.scene} />
          <h2>{a.title}</h2>
          <p>{a.body[0]}</p>
          <Go to={"insight-" + a.slug}>Read and explore</Go>
        </div>
      </div>
    </section>
  );
}
