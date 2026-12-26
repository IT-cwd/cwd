import { useRef, useState } from "react";
import { Expand, X, Plus, Minus } from "lucide-react";
import { Art, Sketch } from "./core";
export function Measures({ p }) {
  return (
    <div className="figures">
      {p.headline_figures.map((f) => (
        <div key={f.label}>
          <b>
            {f.value} {f.unit}
          </b>
          {f.label}
        </div>
      ))}
    </div>
  );
}
export function Visual({ p }) {
  const dialog = useRef();
  const [zoom, set] = useState(false);
  return p.image ? (
    <figure>
      <button className="drawing" onClick={() => dialog.current.showModal()}>
        <Art src={p.image} label={p.image_alt} />
        <Expand />
      </button>
      <figcaption>{p.image_caption}</figcaption>
      <dialog className="lightbox" ref={dialog}>
        <div className="line">
          <button className="flex" onClick={() => set(!zoom)}>
            {zoom ? <Minus /> : <Plus />}
            {zoom ? "Fit drawing" : "Zoom drawing"}
          </button>
          <button
            aria-label="Close drawing"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <div className="pan">
          <Art
            src={p.image}
            label={p.image_alt}
            style={zoom ? { width: "200%", height: "150vh" } : {}}
          />
        </div>
      </dialog>
    </figure>
  ) : (
    <Sketch id={p.stage.key} />
  );
}
