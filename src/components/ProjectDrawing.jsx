import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

export function ProjectDrawing({ project }) {
  const dialog = useRef(null);
  return (
    <figure className="project-drawing">
      <button
        className="drawing-preview"
        aria-label={"Enlarge drawing — " + project.image_alt}
        onClick={() => dialog.current.showModal()}
      >
        <img src={project.image} alt={project.image_alt} />
        <span>
          <Maximize2 size={19} />
        </span>
      </button>
      <figcaption>{project.image_caption}</figcaption>
      <dialog
        ref={dialog}
        aria-label={project.image_alt}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            aria-label="Close drawing"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <img src={project.image} alt={project.image_alt} />
          <p>{project.image_caption}</p>
        </div>
      </dialog>
    </figure>
  );
}
