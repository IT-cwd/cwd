import { useState } from "react";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { email, links, phone, address } from "../config/site";
import { Button } from "./Button";

export function Enquiry({ job = false }) {
  const [draft, set] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject =
      (job ? "Career enquiry" : "Project enquiry") +
      " from " +
      data.get("Name");
    const body = Array.from(data, ([k, v]) => k + ": " + v).join("\n");
    const href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    set(href);
    window.location.href = href;
  };
  return (
    <section className="wrap block split">
      <div>
        <div className="label">{job ? "Careers" : "Bengaluru, India"}</div>
        <h2>{job ? "Why join CWD?" : "Get in touch"}</h2>
        {job ? (
          <>
            <p>
              Work with surveyors, GIS analysts, hydrologists and design
              engineers on the same water problem. Follow field measurements
              into a working model and see how they shape infrastructure for
              towns and cities.
            </p>
            <p>
              We welcome expressions of interest in hydraulic modelling, water
              resources, surveying and infrastructure design.
            </p>
          </>
        ) : (
          <>
            <p className="link">
              <MapPin />
              {address}
            </p>
            <a className="link" href={"tel:" + phone.replaceAll(" ", "")}>
              <Phone />
              {phone}
            </a>
          </>
        )}
        <a className="link" href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
      </div>
      {links[job ? "careers" : "enquiry"] ? (
        <Button to={links[job ? "careers" : "enquiry"]}>
          {job ? "Apply online" : "Submit an enquiry"}
        </Button>
      ) : (
        <form onSubmit={submit} onChange={() => set("")}>
          <h3>{job ? "Apply to CWD" : "Tell us about your project"}</h3>
          {["Name", "Email", job ? "Area of interest" : "Organisation"].map(
            (k) => (
              <label key={k}>
                {k}
                <input
                  required={k !== "Organisation"}
                  maxLength="100"
                  type={k === "Email" ? "email" : "text"}
                  name={k}
                />
              </label>
            ),
          )}
          <label>
            {job ? "Experience and portfolio link" : "Project details"}
            <textarea required maxLength="900" name="Message" rows="4" />
          </label>
          <p>
            Opens your email app.{" "}
            {job
              ? "Attach your CV before sending."
              : "Review and send your message there."}
          </p>
          <button className="btn">
            Create email <ArrowUpRight />
          </button>
          {draft && (
            <p role="status">
              If your email app didn’t open, send the details above to {email}{" "}
              or{" "}
              <a className="blue" href={draft}>
                reopen the draft
              </a>
              .
            </p>
          )}
        </form>
      )}
    </section>
  );
}
