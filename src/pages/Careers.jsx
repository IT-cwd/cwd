import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { href } from "../routes";
import { Sketch, Art, Marker, Go, photo } from "../components/core";
import { roles, Draft } from "../components/forms";
export function Careers() {
  const [n, select] = useState(0);
  const [role, title, body, example] = roles[n];
  return (
    <>
      <section className="frame block duo">
        <div>
          <Marker>Careers at CWD</Marker>
          <h1>
            In the field.
            <br />
            <em>At the drawing board.</em>
          </h1>
          <p className="intro">
            Work alongside surveyors, engineers and hydrologists to design the
            systems that carry water through cities and villages.
          </p>
          <a className="go" href="#practices">
            Explore the teams <ArrowRight />
          </a>
        </div>
        <Sketch id="crew" />
      </section>
      <section className="ink" id="practices">
        <div className="frame block">
          <Marker>Areas of work</Marker>
          <div className="rolegrid">
            {roles.map(([r], i) => (
              <button key={r} aria-pressed={n === i} onClick={() => select(i)}>
                <small>0{i + 1}</small>
                {r}
              </button>
            ))}
          </div>
          <div className="duo enter" key={n}>
            <Art
              cls="land"
              src={photo(["earthworks", "pumps", "planning"][n])}
            />
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
              <Go plain to={"project-" + example}>
                See a related project
              </Go>
            </div>
          </div>
        </div>
      </section>
      <section className="frame block duo">
        <div>
          <Marker>Expressions of interest</Marker>
          <h2>Tell us about your work.</h2>
          <p>
            Share an example from a project or your studies. Explain the
            problem, your contribution and what you learned.
          </p>
          <p>
            These are areas of practice. Contact our team to ask about current
            vacancies.
          </p>
        </div>
        <Draft role={role} />
      </section>
    </>
  );
}
