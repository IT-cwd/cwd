import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Art, Marker } from "./core";
import { linkedin } from "../config/site";
import leadership from "../content/team.json";
import people from "../content/people.json";

const profiles = [...leadership, ...people].sort((a, b) =>
  a.name.localeCompare(b.name, "en"),
);
const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
function Initials({ name }) {
  const words = name
    .replace(/^Dr\. /, "")
    .split(",")[0]
    .split(" ");
  return (
    <span className="monogram" aria-hidden="true">
      {words
        .slice(0, 2)
        .map((word) => word[0])
        .join("")}
    </span>
  );
}

export function TeamDirectory() {
  const [query, search] = useState("");
  const [leadersOnly, filter] = useState(false);
  const results = (leadersOnly ? leadership : profiles).filter((person) =>
    normalize(person.name + " " + person.role).includes(normalize(query)),
  );
  return (
    <section
      id="team"
      className="team-directory"
      aria-labelledby="team-heading"
    >
      <div className="frame block">
        <div className="line">
          <Marker>People at CWD</Marker>
          <a
            className="go plain"
            href={linkedin + "people/"}
            target="_blank"
            rel="noopener noreferrer"
          >
            See people on LinkedIn <ArrowUpRight size={17} />
          </a>
        </div>
        <h2 id="team-heading">
          Meet the <em>team.</em>
        </h2>
        <p>
          Explore CWD leadership and public LinkedIn profiles that list Clear
          Water Dynamics. Roles are shown where available.
        </p>
        <div className="line people-controls">
          <div className="switch">
            <button aria-pressed={!leadersOnly} onClick={() => filter(false)}>
              All profiles
            </button>
            <button aria-pressed={leadersOnly} onClick={() => filter(true)}>
              Leadership
            </button>
          </div>
          <label className="people-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              placeholder="Search by name or role"
              aria-label="Search by name or role"
              onChange={(event) => search(event.target.value)}
            />
          </label>
        </div>
        <div className="line people-count">
          <span role="status">
            {results.length} {results.length === 1 ? "profile" : "profiles"}
          </span>
          {(query || leadersOnly) && (
            <button
              onClick={() => {
                search("");
                filter(false);
              }}
            >
              Clear filters
            </button>
          )}
        </div>
        <div className="people-grid">
          {results.map(({ name, role, linkedin: profile, photo }) => {
            const Element = profile ? "a" : "div";
            return (
              <Element
                className="person-card"
                key={name}
                {...(profile
                  ? {
                      href: profile,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": name + " on LinkedIn",
                    }
                  : {})}
              >
                {photo ? (
                  <Art cls="person-photo" label={name} src={photo} />
                ) : (
                  <Initials name={name} />
                )}
                <div>
                  <h3>{name}</h3>
                  {role && <p>{role}</p>}
                  {profile && (
                    <span className="profile-link">
                      LinkedIn <ArrowUpRight size={14} />
                    </span>
                  )}
                </div>
              </Element>
            );
          })}
        </div>
        {!results.length && (
          <p>
            No matching profiles. Try a different name or clear the filters.
          </p>
        )}
      </div>
    </section>
  );
}
