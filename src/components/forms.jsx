import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { services, email, links } from "../routes";
import { Go } from "./core";
export const roles = [
  [
    "Survey and GIS",
    "Observe the site",
    "Record terrain, drain levels and outfalls. Turn those measurements into maps a modelling team can use.",
    "six-cities",
  ],
  [
    "Water modelling",
    "Test a network",
    "Build hydraulic models of pipes or channels. Explore what changes when a pump stops or rainfall intensifies.",
    "karnataka-supply",
  ],
  [
    "Civil design",
    "Draw the solution",
    "Coordinate water lines with roads and sewers. Prepare levels, quantities and drawings for construction.",
    "township",
  ],
];
export function Draft({ role }) {
  const [review, show] = useState("");
  const job = Boolean(role),
    endpoint = job ? links.careers : links.enquiry;
  if (endpoint)
    return <Go to={endpoint}>{job ? "Apply online" : "Open enquiry form"}</Go>;
  function prepare(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    show(Array.from(data, ([k, v]) => k + " — " + v).join("\n\n"));
  }
  const title = job ? "Career enquiry" : "Project enquiry";
  return (
    <div className="draft">
      <form hidden={Boolean(review)} onSubmit={prepare}>
        <small>{title}</small>
        <h2>{job ? "Introduce yourself" : "Tell us about your site"}</h2>
        <div className="fields">
          <label>
            Your name
            <input name="Name" autoComplete="name" required maxLength={90} />
          </label>
          <label>
            Email
            <input
              type="email"
              name="Email"
              autoComplete="email"
              required
              maxLength={120}
            />
          </label>
        </div>
        {job ? (
          <label>
            Practice area
            <select key={role} name="Practice area" defaultValue={role}>
              {roles.map(([r]) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
        ) : (
          <>
            <label>
              Organisation
              <input name="Organisation" maxLength={120} />
            </label>
            <label>
              Project type
              <select name="Project type">
                <option>General enquiry</option>
                {services.map((s) => (
                  <option key={s.key}>{s.name}</option>
                ))}
              </select>
            </label>
          </>
        )}
        <label>
          {job
            ? "Experience and portfolio link"
            : "Location and project requirements"}
          <textarea required name="Details" rows={4} maxLength={850} />
        </label>
        <button className="go">
          Review draft <ArrowRight />
        </button>
      </form>
      {review && (
        <div className="enter">
          <small>Review your email</small>
          <h2>{title}</h2>
          <p style={{ whiteSpace: "pre-wrap" }}>{review}</p>
          <div className="flex">
            <button onClick={() => show("")}>Edit</button>
            <Go
              to={
                "mailto:" +
                email +
                "?subject=" +
                encodeURIComponent(title) +
                "&body=" +
                encodeURIComponent(review)
              }
            >
              Open email app
            </Go>
          </div>
        </div>
      )}
      <p className="fine">
        Send from your email app to {email}. {job && "Attach your CV there."}
      </p>
    </div>
  );
}
