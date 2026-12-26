import { ProjectMap } from "../components/ProjectMap";
import { Button } from "../components/Button";
import { Gallery } from "../components/Gallery";
import { Project } from "./Project";
export function ProjectPages({ id }) {
  return id ? (
    <Project id={id} />
  ) : (
    <>
      <ProjectMap />
      <Gallery all />
      <section className="wrap block">
        <h2>Also delivered</h2>
        <ul>
          {[
            "Basin Bridge railway yard, Chennai — drainage realignment for elevated tracks and pumping design",
            "CMC Vellore town campus — drone survey and stormwater master plan",
            "Cement plants, Madhya Pradesh — network design and water audit",
            "Gosundha Dam, Rajasthan — dam-break inundation mapping",
            "Bengaluru — rainwater harvesting for 16 government schools",
          ].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="actions">
          <Button to="/deck.html">Presentation</Button>
          <Button to="/brochure.html">Brochure</Button>
        </div>
      </section>
    </>
  );
}
