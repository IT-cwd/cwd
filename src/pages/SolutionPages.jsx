import { ArrowLeft } from "lucide-react";
import { services, sectors } from "../content/solutions.json";
import { Why } from "../components/Why";
import { Clients } from "../components/Clients";
import { Solutions } from "../components/Solutions";
import { Banner } from "../components/Banner";
import { Gallery } from "../components/Gallery";
export function SolutionPages({ id }) {
  if (!id)
    return (
      <>
        <Solutions />
        <Why />
        <Clients />
      </>
    );
  const { name, pic, copy, uses } = services.find((s) => s.key === id);
  return (
    <>
      <Banner tag="Solutions" title={name} pic={pic}>
        <p>{copy}</p>
      </Banner>
      <div className="wrap block">
        <a className="link" href="/solutions/">
          <ArrowLeft />
          All solutions
        </a>
        <h2>How we can help</h2>
        <div className="grid">
          {uses.map((t) => (
            <h3 className="fact" key={t}>
              {t}
            </h3>
          ))}
        </div>
        <p>
          Sectors we serve include{" "}
          {Object.keys(sectors)
            .filter((k) => sectors[k].includes(id))
            .join(", ")
            .toLowerCase()}
          .
        </p>
      </div>
      <Gallery stage={id} />
      <Clients />
    </>
  );
}
