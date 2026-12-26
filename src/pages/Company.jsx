import { TeamDirectory } from "../components/TeamDirectory";
import { useState } from "react";
import { Plus, Minus, ArrowUpRight, ArrowRight } from "lucide-react";
import { href, linkedin } from "../routes";
import { photo, Art, Sketch, Go, Next, Marker } from "../components/core";
import { verticals, steps } from "../content/company.json";
import team from "../content/team.json";
import { Voices } from "../components/Voices";
export function Company() {
  const [i, set] = useState(0);
  const [lead, pick] = useState(0);
  const person = team[lead];
  return (
    <>
      <section className="frame block">
        <Marker>Company / Bengaluru</Marker>
        <div className="manifest">
          <h1>
            One team.
            <br />
            <em>Six disciplines.</em>
          </h1>
          <div>
            <p className="intro">
              Clear Water Dynamics is a water infrastructure consultancy based
              in Bengaluru. Surveyors, hydrologists and design engineers work
              together on assignments across four continents.
            </p>
            <a className="go plain" href="#team">
              Meet the team <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="place">
          <Sketch id="town" />
          <div>
            <small>How we work</small>
            <h2>From ground levels to working drawings.</h2>
            {steps.map((t, j) => (
              <div key={t.number}>
                <button
                  className="choice"
                  aria-expanded={i === j}
                  onClick={() => set(i === j ? -1 : j)}
                >
                  {t.title}
                  {i === j ? <Minus /> : <Plus />}
                </button>
                {i === j && <p className="enter">{t.text}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="ink">
        <div className="frame block">
          <Marker>Leadership</Marker>
          <div className="duo leaders">
            <div>
              {team.map((t, j) => (
                <button
                  className="choice"
                  key={t.name}
                  aria-pressed={lead === j}
                  onClick={() => pick(j)}
                >
                  {t.name}
                  <ArrowRight />
                </button>
              ))}
            </div>
            <div key={lead} className="enter">
              {person.photo ? (
                <Art src={person.photo} label={person.name} cls="portrait" />
              ) : (
                <div className="initials">
                  {person.name
                    .replace("Dr. ", "")
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
              )}
              <small>{person.role}</small>
              <h2>{person.name}</h2>
              <p>{person.bio}</p>
              <Go plain to={person.linkedin || linkedin}>
                {person.linkedin ? "View LinkedIn profile" : "CWD on LinkedIn"}
              </Go>
            </div>
          </div>
        </div>
      </section>
      <TeamDirectory />
      <section className="frame block">
        <Marker>Practice areas</Marker>
        <h2>Who works on a project?</h2>
        <div className="thirds">
          {verticals.map(([name, desc, key], j) => (
            <a
              className="ruled"
              key={key}
              href={href(
                (key === "early-warning" ? "project-" : "solution-") + key,
              )}
            >
              <div className="line">
                <small>0{j + 1}</small>
                <ArrowUpRight />
              </div>
              <h3>CWD {name}</h3>
              <p>{desc}</p>
            </a>
          ))}
        </div>
      </section>
      <Voices />
      <Next title="Join our team" to="careers" />
    </>
  );
}
