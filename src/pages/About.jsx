import { ArrowUpRight } from "lucide-react";
import { linkedin } from "../config/site";
import { Stats } from "../components/Stats";
import { Why } from "../components/Why";
import { Clients } from "../components/Clients";
import { Banner } from "../components/Banner";
import { Gallery } from "../components/Gallery";
import team from "../content/team.json";
export function About() {
  return (
    <>
      <Banner
        title="About Clear Water Dynamics"
        tag="Bengaluru, India"
        pic="lake"
      >
        <p>
          We help cities and industries understand where water comes from, where
          it flows and how to manage it safely.
        </p>
      </Banner>
      <Stats />
      <Why />
      <section className="wrap block">
        <h2>Our leadership</h2>
        <div className="team">
          {team.map(({ name, role, bio, photo }) => (
            <article key={name}>
              {photo && <img alt={name} src={photo} />}
              <h3>{name}</h3>
              <small>{role}</small>
              <p>{bio}</p>
            </article>
          ))}
        </div>
        <a className="link" href={linkedin}>
          CWD on LinkedIn <ArrowUpRight />
        </a>
      </section>
      <Gallery />
      <Clients />
    </>
  );
}
