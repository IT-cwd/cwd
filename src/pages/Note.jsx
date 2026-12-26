import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { articles, href } from "../routes";
import { Marker, Next, Go } from "../components/core";
function Experiment({ slug }) {
  const [v, set] = useState(4);
  const storm = slug === "rainfall",
    flood = slug === "models";
  const label = storm
    ? "Storm duration"
    : flood
      ? "Water level"
      : "Tank elevation";
  const value = storm ? v + " h" : flood ? v + " / 10" : v * 5 + " m";
  const y = 158 - v * 10;
  return (
    <section className="experiment ink">
      <small>
        Illustrative model ·{" "}
        {storm
          ? "60 mm of rain"
          : flood
            ? "Cross-section"
            : "Elevation profile"}
      </small>
      <svg viewBox="0 0 440 205" aria-label={label + " " + value}>
        <path
          d="M20 180H420M20 130H420M20 80H420M20 30H420"
          stroke="#ffffff32"
        />
        {storm ? (
          Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={26 + i * 40}
              y={180 - 150 / v}
              width="28"
              height={150 / v}
              rx="2"
              fill={i < v ? "#6fe6f7" : "transparent"}
            />
          ))
        ) : flood ? (
          <>
            <rect x="20" y={y} width="400" height={180 - y} fill="#47d9f7" />
            <path
              d="M20 56L96 89L157 89L190 171H251L288 103H351L420 75V190H20Z"
              fill="#285775"
              stroke="#b3def0"
              strokeWidth="2"
            />
          </>
        ) : (
          <>
            <path
              d={"M24 167 H140 L305 " + y + " H398"}
              fill="none"
              stroke="#74eaff"
              strokeWidth="6"
            />
            <rect x="345" y={y - 40} width="52" height="40" fill="#89ddff" />
            <path
              d={"M372 " + y + "V168H416"}
              stroke="#fff"
              strokeDasharray="4 4"
              fill="none"
            />
            <circle cx="118" cy="167" r="12" fill="#fff" />
          </>
        )}
      </svg>
      <label>
        <span className="line">
          {label}
          <b>{value}</b>
        </span>
        <input
          type="range"
          min="1"
          max="10"
          value={v}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <p aria-live="polite">
        {storm
          ? "Average intensity is " +
            Number((60 / v).toFixed(1)) +
            " mm/h. The total rainfall stays the same."
          : flood
            ? v >= 7
              ? "Water reaches both banks and spreads across the lower ground."
              : v >= 6
                ? "Water spreads beyond the lower bank."
                : "The flow stays inside this channel."
            : "The tank is " +
              v * 5 +
              " m above the source. A pump must also overcome losses along the pipe."}
      </p>
    </section>
  );
}
export function Note({ id }) {
  const i = articles.findIndex((a) => a.slug === id),
    a = articles[i];
  return (
    <>
      <article className="frame block note">
        <a className="back" href={href("insights")}>
          <ArrowLeft /> Insights
        </a>
        <Marker>{a.category}</Marker>
        <h1>{a.title}</h1>
        <div className="duo">
          <div>
            <p className="intro">{a.body[0]}</p>
            <h2>{a.heading}</h2>
            {a.body.slice(1).map((t) => (
              <p key={t}>{t}</p>
            ))}
            <Go plain to={"project-" + a.project}>
              Read the case study
            </Go>
          </div>
          <Experiment slug={id} />
        </div>
      </article>
      <Next
        title="Next article"
        to={"insight-" + articles[(i + 1) % articles.length].slug}
      />
    </>
  );
}
